import React, { useState } from 'react';
import { Character } from '../types';
import { ALL_TAGS } from '../data/archiveData';
import { soundEffects } from '../utils/audio';

interface PromptArchiveViewProps {
  characters: Character[];
  onSelectCharacter: (char: Character) => void;
  onOpenContact: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  activeNavTab: string;
  onTabChange: (tab: string) => void;
}

export const PromptArchiveView: React.FC<PromptArchiveViewProps> = ({
  characters,
  onSelectCharacter,
  onOpenContact,
  isMuted,
  onToggleMute,
  activeNavTab,
  onTabChange,
}) => {
  // Panel state: 'characters' | 'search' | 'tag'
  const [activePanel, setActivePanel] = useState<'characters' | 'search' | 'tag'>(
    activeNavTab === 'search' ? 'search' : activeNavTab === 'tag' ? 'tag' : 'characters'
  );

  // Sort state: 'all' | 'new' | 'locked'
  const [sortOption, setSortOption] = useState<'all' | 'new' | 'locked'>('all');

  // Search Panel state
  const [searchInput, setSearchInput] = useState<string>('');

  // Tag Panel state
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());

  // Plot Modal State
  const [selectedPlotChar, setSelectedPlotChar] = useState<Character | null>(null);

  // Unlocked characters state (Session-only, re-locks after action)
  const [unlockedCharIds, setUnlockedCharIds] = useState<Set<string>>(new Set());

  // Password modal states
  const [passwordModalChar, setPasswordModalChar] = useState<Character | null>(null);
  const [enteredPass, setEnteredPass] = useState<string>('');
  const [passError, setPassError] = useState<string>('');
  const [pendingAction, setPendingAction] = useState<{ type: 'plot' | 'ggai'; char: Character } | null>(null);
  const [failedAttemptsMap, setFailedAttemptsMap] = useState<Record<string, number>>({});
  const [hintModal, setHintModal] = useState<{ charId: string; charName: string; hint: string } | null>(null);

  // Donate Modal State ("Một chút yêu thương ♡")
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);

  const handleUnlockSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!passwordModalChar) return;

    const rawPass = passwordModalChar.password || '1234';
    const cleanEntered = enteredPass.trim().replace(/\s+/g, '');
    const cleanTarget = rawPass.trim().replace(/\s+/g, '');

    const isCorrect =
      cleanEntered === cleanTarget ||
      cleanEntered === cleanTarget.replace(',', '.') ||
      cleanEntered === cleanTarget.replace('.', ',') ||
      (cleanTarget === '12,00' && (cleanEntered === '12' || cleanEntered === '12.00'));

    if (isCorrect) {
      soundEffects.playAntiqueChime(880);

      const targetChar = passwordModalChar;
      const action = pendingAction;
      setPasswordModalChar(null);
      setEnteredPass('');
      setPassError('');
      setPendingAction(null);

      if (action?.type === 'plot') {
        setUnlockedCharIds((prev) => new Set(prev).add(targetChar.id));
        setSelectedPlotChar(targetChar);
      } else if (action?.type === 'ggai' && targetChar.linkGGAI) {
        window.open(targetChar.linkGGAI, '_blank', 'noopener,noreferrer');
      }
    } else {
      soundEffects.playAntiqueChime(300);
      const currentFails = (failedAttemptsMap[passwordModalChar.id] || 0) + 1;
      setFailedAttemptsMap((prev) => ({
        ...prev,
        [passwordModalChar.id]: currentFails,
      }));

      setPassError(`Mật khẩu không chính xác! (Đã thử sai ${currentFails} lần)`);

      if (currentFails % 10 === 0 && passwordModalChar.hint) {
        setHintModal({
          charId: passwordModalChar.id,
          charName: passwordModalChar.name,
          hint: passwordModalChar.hint
        });
      }
    }
  };

  const handleClosePlotModal = () => {
    if (selectedPlotChar?.isLocked) {
      setUnlockedCharIds((prev) => {
        const next = new Set(prev);
        next.delete(selectedPlotChar.id);
        return next;
      });
    }
    setSelectedPlotChar(null);
  };

  const handleGgaiClick = (e: React.MouseEvent, char: Character) => {
    e.stopPropagation();
    if (char.isLocked && !unlockedCharIds.has(char.id)) {
      soundEffects.playPageTurn();
      setPasswordModalChar(char);
      setPendingAction({ type: 'ggai', char });
      setEnteredPass('');
      setPassError('');
    } else if (char.linkGGAI) {
      window.open(char.linkGGAI, '_blank', 'noopener,noreferrer');
    }
  };

  const handlePlotClick = (e: React.MouseEvent, char: Character) => {
    e.stopPropagation();
    if (char.isLocked && !unlockedCharIds.has(char.id)) {
      soundEffects.playPageTurn();
      setPasswordModalChar(char);
      setPendingAction({ type: 'plot', char });
      setEnteredPass('');
      setPassError('');
    } else {
      soundEffects.playPageTurn();
      setSelectedPlotChar(char);
    }
  };

  // Dynamic Vote state tracking
  const [votesMap, setVotesMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    characters.forEach((c) => {
      initial[c.id] = c.votes ?? c.likes ?? 0;
    });
    return initial;
  });

  const [votedSet, setVotedSet] = useState<Set<string>>(new Set());

  // Toggle vote handler
  const handleToggleVote = (charId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundEffects.playAntiqueChime(750);

    const isCurrentlyVoted = votedSet.has(charId);

    if (isCurrentlyVoted) {
      setVotedSet((prev) => {
        const next = new Set(prev);
        next.delete(charId);
        return next;
      });
      setVotesMap((vm) => {
        const currentCount = vm[charId] ?? 0;
        return {
          ...vm,
          [charId]: Math.max(0, currentCount - 1),
        };
      });
    } else {
      setVotedSet((prev) => {
        const next = new Set(prev);
        next.add(charId);
        return next;
      });
      setVotesMap((vm) => {
        const currentCount = vm[charId] ?? 0;
        return {
          ...vm,
          [charId]: currentCount + 1,
        };
      });
    }
  };

  // Handle panel tab changes
  const handlePanelSwitch = (panel: 'characters' | 'search' | 'tag') => {
    soundEffects.playPageTurn();
    setActivePanel(panel);
    onTabChange(panel);
  };

  // Sort, Tag and Search logic
  const getSortedCharacters = () => {
    let list = [...characters];

    // Selected Tags Filter
    if (selectedTags.size > 0) {
      list = list.filter((c) => {
        const charTags: string[] = c.tags || [];
        return Array.from(selectedTags).some((selTag: string) =>
          charTags.some((t: string) => String(t).toLowerCase() === String(selTag).toLowerCase())
        );
      });
    }

    // Text Search Filter
    if (searchInput.trim()) {
      const query = searchInput.toLowerCase().trim();
      list = list.filter((c) => {
        const matchName = c.name.toLowerCase().includes(query);
        const matchDesc = (c.description || '').toLowerCase().includes(query);
        const matchRole = (c.role || '').toLowerCase().includes(query);
        const matchTitle = (c.vietnameseTitle || '').toLowerCase().includes(query);
        const matchTags = (c.tags || []).some((t) => t.toLowerCase().includes(query));
        const matchPlot = (c.plot || '').toLowerCase().includes(query);
        return matchName || matchDesc || matchRole || matchTitle || matchTags || matchPlot;
      });
    }

    if (sortOption === 'locked') {
      return list.filter((c) => c.isLocked);
    } else if (sortOption === 'new') {
      return list.sort((a, b) => (b.created ?? 0) - (a.created ?? 0));
    }
    return list;
  };

  // Search logic
  const getSearchFilteredCharacters = () => {
    if (!searchInput.trim()) return characters;
    const query = searchInput.toLowerCase().trim();
    return characters.filter((c) => {
      const matchName = c.name.toLowerCase().includes(query);
      const matchDesc = (c.description || '').toLowerCase().includes(query);
      const matchRole = (c.role || '').toLowerCase().includes(query);
      const matchTitle = (c.vietnameseTitle || '').toLowerCase().includes(query);
      const matchTags = (c.tags || []).some((t) => t.toLowerCase().includes(query));
      const matchPlot = (c.plot || '').toLowerCase().includes(query);
      return matchName || matchDesc || matchRole || matchTitle || matchTags || matchPlot;
    });
  };

  // Tag filter logic
  const toggleTag = (tag: string) => {
    soundEffects.playPageTurn();
    setSelectedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      return next;
    });
  };

  const getTagFilteredCharacters = () => {
    if (selectedTags.size === 0) return characters;
    return characters.filter((c) => {
      const charTags: string[] = c.tags || [];
      return Array.from(selectedTags).some((selTag: string) =>
        charTags.some((t: string) => String(t).toLowerCase() === String(selTag).toLowerCase())
      );
    });
  };

  const sortedList = getSortedCharacters();
  const searchList = getSearchFilteredCharacters();
  const tagList = getTagFilteredCharacters();

  // Helper render for single Horizontal Character Frame
  const renderHorizontalCharacterCard = (char: Character, index: number) => {
    const isVoted = votedSet.has(char.id);
    const voteCount = votesMap[char.id] ?? char.votes ?? char.likes ?? 0;

    return (
      <article
        key={char.id}
        className="bg-[#FFFCFA] border border-[#E9BBCD] rounded-2xl p-5 shadow-[0_18px_50px_rgba(118,99,110,0.14)] hover:shadow-[0_24px_70px_rgba(185,149,167,0.22)] hover:bg-[#FFF8FB] transition-all duration-300 flex flex-col gap-4"
      >
        {/* TOP: Dedicated Character Info Layout with compact Blink-Blink Image Frame */}
        <div className="flex flex-row gap-4 items-start w-full">
          {/* Shimmering compact 1:1 square blink-blink card frame */}
          {char.avatarUrl && (
            <div className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-[#E9BBCD] bg-gradient-to-b from-[#FFFCFA] to-[#FFF8F3] blink-blink-card group/avatar shadow-sm flex items-center justify-center">
              <img
                src={char.avatarUrl}
                alt={char.name}
                className="w-full h-full object-cover rounded-lg group-hover/avatar:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Elegant vignette glaze */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FBE3EC]/10 via-transparent to-white/10 pointer-events-none" />

              {/* Minimal Twinkling Sparkle Decors */}
              <span className="sparkle-decor top-1 left-1 text-[10px]" style={{ animationDelay: '0s' }}>✦</span>
              <span className="sparkle-decor bottom-1.5 right-1.5 text-[9px]" style={{ animationDelay: '0.6s' }}>✧</span>
            </div>
          )}

          {/* Character Details Column */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#4D4449] leading-tight flex items-center gap-2">
                  <span>{char.name}</span>
                  {char.isLocked && (
                    <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded font-bold flex items-center gap-1 border ${
                      unlockedCharIds.has(char.id)
                        ? 'bg-[#F0ECF6] text-[#76636E] border-[#DDD6EB]'
                        : 'bg-[#FBE3EC] text-[#76636E] border-[#D8A7BB]'
                    }`}>
                      {unlockedCharIds.has(char.id) ? '🔓 Đã mở' : '🔒 Khóa'}
                    </span>
                  )}
                </h3>
                {char.role && (
                  <span className="bg-[#B995A7] text-[#FFFCFA] text-[9px] font-semibold px-2 py-0.5 rounded-full border border-[#E2CFA9] whitespace-nowrap">
                    {char.role}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold text-[#76636E] bg-[#FBE3EC] border border-[#F4D1DE] px-2 py-0.5 rounded-full shrink-0">
                #{index + 1}
              </span>
            </div>

            <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#76636E] mt-1">
              {char.vietnameseTitle || char.englishTitle} {char.faction ? `• ${char.faction}` : ''}
            </div>

            <p className="text-xs sm:text-sm text-[#4D4449] italic mt-2 leading-relaxed">
              "{char.vietnameseQuote || char.quote || char.description || 'Chưa có thông tin mô tả.'}"
            </p>

            {/* Tags */}
            {char.tags && char.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {char.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-[#FFF1F6] text-[#76636E] border border-[#F4D1DE] text-[9px] font-medium px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM ACTION BARS: "Link GGAI" | "Plot" | "vote" */}
        <div className="pt-3 border-t border-[#F4D1DE] flex flex-wrap sm:flex-nowrap items-center gap-2.5">
          {/* 1. Link GGAI Bar */}
          <button
            onClick={(e) => handleGgaiClick(e, char)}
            className="flex-1 sm:flex-none border border-[#D8A7BB] bg-[#FFF8F3] hover:bg-[#FBE3EC] text-[#76636E] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="Mở Google AI Studio Prompt"
          >
            <span>{char.isLocked && !unlockedCharIds.has(char.id) ? '🔒' : '✨'}</span>
            <span>Link GGAI</span>
          </button>

          {/* 2. Plot Bar */}
          <button
            onClick={(e) => handlePlotClick(e, char)}
            className="flex-1 sm:flex-none border border-[#E2CFA9] bg-[#FFF8F3] hover:bg-[#FBE3EC] text-[#76636E] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="Đọc cốt truyện & bối cảnh"
          >
            <span>{char.isLocked && !unlockedCharIds.has(char.id) ? '🔒' : '📜'}</span>
            <span>Plot</span>
          </button>

          {/* 3. Vote Bar */}
          <button
            onClick={(e) => handleToggleVote(char.id, e)}
            className={`flex-2 sm:flex-1 py-2.5 px-5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-98 ${
              isVoted
                ? 'bg-gradient-to-r from-[#C4A1B2] to-[#AE899D] text-[#FFFCFA] border border-[#E2CFA9]'
                : 'bg-[#FFF8F3] hover:bg-[#FBE3EC] text-[#76636E] border border-[#D8A7BB]'
            }`}
            title={isVoted ? 'Bỏ bình chọn' : 'Bình chọn cho nhân vật'}
          >
            <span className="text-base leading-none">{isVoted ? '♥' : '♡'}</span>
            <span>{isVoted ? `Đã Vote (${voteCount})` : `Vote (${voteCount})`}</span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="app-container font-montserrat">
      {/* =======================================================
           TOP BAR
         ======================================================= */}
      <header className="topbar-archive">
        {/* Left space reserved for floating music widget */}
        <div className="w-24"></div>

        {/* Right side: Donate button */}
        <div className="top-actions flex items-center gap-2">
          <button
            id="topbar-donate-btn"
            onClick={() => {
              soundEffects.playPageTurn();
              setIsDonateModalOpen(true);
            }}
            className="px-4 py-1.5 rounded-full border border-[#D8A7BB] bg-gradient-to-r from-[#FBE3EC] via-[#F4D1DE] to-[#E9BBCD] hover:from-[#F4D1DE] hover:to-[#D8A7BB] text-[#4D4449] font-bold text-xs shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <span>Một chút yêu thương ♡</span>
          </button>
        </div>
      </header>

      {/* =======================================================
           HERO SECTION
         ======================================================= */}
      <section className="hero-archive">
        <div className="hero-small">Character Archive</div>
        <h1 className="hero-title-archive">The Collection</h1>
        <p className="hero-sub-archive">A little world of fictional people</p>
        <div className="ornament">✦ ─── ✦</div>
      </section>

      {/* =======================================================
           CONTENT PANELS
         ======================================================= */}
      <main className="content px-4 sm:px-5 pb-20">
        {/* =======================================================
             CHARACTERS LIST
           ======================================================= */}
        <section className="panel-animate">
          <div className="section-head">
            <div>
              <div className="section-kicker">Explore the archive</div>
              <h2 className="section-title">Characters</h2>
            </div>
          </div>

          {/* Direct Search Input Bar */}
          <div className="search-box shadow-sm mb-3">
            <span className="text-lg text-[#76636E]">⌕</span>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Tìm kiếm nhân vật, tag, plot..."
              autoComplete="off"
              className="w-full bg-transparent text-base text-[#4D4449] placeholder-[#9D8E95] focus:outline-none font-cormorant"
            />
            {searchInput && (
              <button
                onClick={() => setSearchInput('')}
                className="text-xs text-[#76636E] hover:text-[#4D4449] font-bold px-1 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Tags List directly below Search Bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#76636E] flex items-center gap-1">
                🏷️ Tags:
              </span>
              {selectedTags.size > 0 && (
                <button
                  onClick={() => setSelectedTags(new Set())}
                  className="text-xs text-[#76636E] underline hover:text-[#4D4449] font-medium cursor-pointer"
                >
                  Xóa chọn ({selectedTags.size})
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 p-2 bg-[#FFFCFA] border border-[#E9BBCD] rounded-xl max-h-36 overflow-y-auto no-scrollbar shadow-inner">
              {ALL_TAGS.map((tag) => {
                const isSelected = selectedTags.has(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F4D1DE] text-[#4D4449] border border-[#D8A7BB] font-semibold shadow-sm scale-105'
                        : 'bg-[#FFF1F6] text-[#76636E] border border-[#F4D1DE] hover:bg-[#FBE3EC]'
                    }`}
                  >
                    {isSelected ? `✓ ${tag}` : tag}
                  </button>
                );
              })}
            </div>
          </div>

            {/* Filter Buttons: "Tất cả", "Mới nhất", "🔒" */}
            <div className="sort-archive">
              <button
                className={sortOption === 'all' ? 'active' : ''}
                onClick={() => {
                  soundEffects.playPageTurn();
                  setSortOption('all');
                }}
              >
                Tất cả
              </button>
              <button
                className={sortOption === 'new' ? 'active' : ''}
                onClick={() => {
                  soundEffects.playPageTurn();
                  setSortOption('new');
                }}
              >
                Mới nhất
              </button>
              <button
                className={sortOption === 'locked' ? 'active' : ''}
                onClick={() => {
                  soundEffects.playPageTurn();
                  setSortOption('locked');
                }}
                title="Nhân vật yêu cầu mật mã mở khóa"
              >
                🔒
              </button>
            </div>

            {/* Horizontal Frame List */}
            <div className="flex flex-col gap-5">
              {sortedList.map((char, index) => renderHorizontalCharacterCard(char, index))}
            </div>
          </section>

      </main>

      {/* =======================================================
           PLOT READER MODAL
         ======================================================= */}
      {selectedPlotChar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn" onClick={handleClosePlotModal}>
          <div className="bg-[#FFFCFA] border border-[#E2CFA9] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-[0_24px_70px_rgba(185,149,167,0.22)]" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-[#F4D1DE] bg-[#FFF8F3] flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#76636E] font-bold block">
                  Cốt Truyện & Bối Cảnh
                </span>
                <h3 className="font-cormorant text-2xl font-bold text-[#4D4449]">
                  {selectedPlotChar.name}
                </h3>
              </div>
              <button
                onClick={handleClosePlotModal}
                className="w-8 h-8 rounded-full bg-[#B995A7] hover:bg-[#9D7E90] text-[#FFFCFA] flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#4D4449] leading-relaxed font-sans">
              {selectedPlotChar.plot ? (
                <div className="whitespace-pre-line font-serif text-[#4D4449] leading-relaxed">
                  {selectedPlotChar.plot}
                </div>
              ) : selectedPlotChar.backstory ? (
                <div className="whitespace-pre-line font-serif text-[#4D4449] leading-relaxed">
                  {selectedPlotChar.backstory}
                </div>
              ) : (
                <p className="italic text-[#76636E]">Chưa có nội dung plot chi tiết cho nhân vật này.</p>
              )}

              {selectedPlotChar.linkGGAI && (
                <div className="pt-4 border-t border-[#F4D1DE]">
                  <a
                    href={selectedPlotChar.linkGGAI}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C4A1B2] to-[#AE899D] hover:from-[#B995A7] hover:to-[#9D7E90] text-[#FFFCFA] border border-[#E2CFA9] px-4 py-2.5 rounded-xl font-semibold text-xs shadow-md transition-all"
                  >
                    <span>✨</span>
                    <span>Mở Prompt Trên Google AI Studio</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =======================================================
           PASSWORD UNLOCK MODAL (🔒)
         ======================================================= */}
      {passwordModalChar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#FFFCFA] border border-[#E2CFA9] rounded-2xl max-w-md w-full p-6 shadow-[0_24px_70px_rgba(185,149,167,0.22)] flex flex-col gap-4 relative">
            <button
              onClick={() => {
                setPasswordModalChar(null);
                setEnteredPass('');
                setPassError('');
              }}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-[#B995A7] text-[#FFFCFA] flex items-center justify-center text-xs font-bold hover:bg-[#9D7E90] transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#FBE3EC] text-[#76636E] border border-[#D8A7BB] flex items-center justify-center mx-auto mb-2 text-2xl shadow-sm">
                🔒
              </div>
              <h3 className="font-cormorant text-2xl font-bold text-[#4D4449]">
                Yêu Cầu Mật Mã
              </h3>
              <p className="text-xs text-[#76636E] font-medium mt-1">
                Nhân vật <strong className="text-[#4D4449]">{passwordModalChar.name}</strong> đang trong trạng thái phong ấn.
              </p>
            </div>

            {passwordModalChar.question && (
              <div className="bg-[#FFF8F3] border border-[#F4D1DE] rounded-xl p-3.5 text-xs text-[#4D4449] whitespace-pre-line leading-relaxed shadow-inner">
                <span className="font-bold text-[#76636E] flex items-center gap-1 mb-1">
                  <span>❓</span>
                  <span>Câu hỏi giải mã:</span>
                </span>
                {passwordModalChar.question}
              </div>
            )}

            {passwordModalChar.hint && (
              <div className="flex flex-col gap-1.5">
                {((failedAttemptsMap[passwordModalChar.id] || 0) >= 10) ? (
                  <div className="bg-[#FBE3EC] border border-[#D8A7BB] rounded-xl p-3 text-xs text-[#76636E] font-medium text-center animate-fadeIn">
                    💡 <strong>Gợi ý (Đã mở khóa):</strong> {passwordModalChar.hint}
                  </div>
                ) : (
                  <div className="text-[11px] text-[#76636E] italic text-center">
                    💡 <em>Bảng gợi ý sẽ tự động hiện khi bạn thử sai mỗi 10 lần. (Hiện tại: {failedAttemptsMap[passwordModalChar.id] || 0}/10 lần)</em>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleUnlockSubmit} className="flex flex-col gap-3">
              <input
                type="password"
                value={enteredPass}
                onChange={(e) => {
                  setEnteredPass(e.target.value);
                  setPassError('');
                }}
                placeholder="Nhập mật khẩu mở khóa..."
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl border border-[#E9BBCD] bg-[#FFFCFA] text-sm text-[#4D4449] placeholder-[#9D8E95] focus:outline-none focus:border-[#B995A7] focus:ring-2 focus:ring-[#F4D1DE]"
              />

              {passError && (
                <div className="text-xs text-[#76636E] font-semibold text-center bg-[#FBE3EC] border border-[#D8A7BB] py-1.5 rounded-lg">
                  {passError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[#C4A1B2] to-[#AE899D] hover:from-[#B995A7] hover:to-[#9D7E90] text-[#FFFCFA] border border-[#E2CFA9] rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-[0_0_24px_rgba(244,209,222,0.78)] cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>🔓</span>
                <span>Mở Khóa Nhân Vật</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =======================================================
           DONATE MODAL ("Một chút yêu thương ♡")
         ======================================================= */}
      {isDonateModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fadeIn"
          onClick={() => setIsDonateModalOpen(false)}
        >
          <div
            className="bg-[#FFFCFA] border border-[#E2CFA9] rounded-2xl max-w-sm w-full p-6 shadow-[0_24px_70px_rgba(185,149,167,0.22)] flex flex-col items-center text-center gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsDonateModalOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-[#B995A7] text-[#FFFCFA] flex items-center justify-center text-xs font-bold hover:bg-[#9D7E90] transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="w-12 h-12 rounded-full bg-[#FBE3EC] text-[#76636E] border border-[#D8A7BB] flex items-center justify-center text-2xl shadow-sm">
              ♡
            </div>

            <div>
              <h3 className="font-cormorant text-2xl font-bold text-[#4D4449]">
                Một Chút Yêu Thương ♡
              </h3>
              <p className="text-xs text-[#76636E] font-medium mt-2 flex items-center justify-center gap-1.5 flex-wrap">
                <span>Cảm ơn bbi đã luôn đồng hành và ủng hộ Dượng</span>
                <img
                  src="https://files.catbox.moe/lm6v8s.gif"
                  alt="sticker"
                  className="w-7 h-7 inline-block object-contain"
                  referrerPolicy="no-referrer"
                />
              </p>
            </div>

            <div className="w-full bg-[#FFF8F3] border border-[#F4D1DE] rounded-xl p-3 shadow-inner flex justify-center items-center">
              <img
                src="https://files.catbox.moe/iwo8c1.png"
                alt="Số tài khoản ủng hộ"
                className="max-w-full h-auto max-h-[60vh] rounded-lg border border-[#E9BBCD] object-contain shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}

      {/* =======================================================
           HINT MODAL (10, 20, 30 fails...)
         ======================================================= */}
      {hintModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FFFCFA] border-2 border-[#D8A7BB] rounded-2xl max-w-sm w-full p-6 shadow-2xl flex flex-col items-center text-center gap-4 relative">
            <div className="w-12 h-12 rounded-full bg-[#FBE3EC] text-[#76636E] border border-[#D8A7BB] flex items-center justify-center text-2xl shadow-sm mb-2">
              💡
            </div>
            <h3 className="font-cormorant text-2xl font-bold text-[#4D4449]">
              Gợi Ý Giải Mã
            </h3>
            <p className="text-sm text-[#76636E] font-medium mb-2">
              Bạn đã nhập sai nhiều lần cho nhân vật <strong className="text-[#4D4449]">{hintModal.charName}</strong>.
            </p>
            <div className="w-full bg-[#FFF8F3] border border-[#F4D1DE] rounded-xl p-4 text-[#4D4449] font-medium shadow-inner">
              "{hintModal.hint}"
            </div>
            <button
              onClick={() => setHintModal(null)}
              className="mt-2 w-full py-2.5 bg-gradient-to-r from-[#C4A1B2] to-[#AE899D] hover:from-[#B995A7] hover:to-[#9D7E90] text-[#FFFCFA] border border-[#E2CFA9] rounded-xl text-sm font-semibold transition-all shadow-md cursor-pointer"
            >
              Đã hiểu & Tiếp tục
            </button>
          </div>
        </div>
      )}

      {/* =======================================================
           FOOTER
         ======================================================= */}
      <footer className="footer-archive">
        <div className="footer-name-archive">L'amour est Hera</div>
        <p>Every character carries a story.</p>
      </footer>
    </div>
  );
};
