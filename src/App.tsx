import React, { useState, useEffect } from 'react';
import {
  INITIAL_CHARACTERS,
  INITIAL_RELATIONSHIPS,
  INITIAL_WORLDS,
  INITIAL_LORE,
  INITIAL_GUESTBOOK
} from './data/archiveData';
import { Character, LoreChapter, GuestbookEntry, WorldRealm } from './types';
import { TopBar } from './components/TopBar';
import { HeroProfile } from './components/HeroProfile';
import { Navigation } from './components/Navigation';
import { IntroBanner } from './components/IntroBanner';
import { FeaturedStories } from './components/FeaturedStories';
import { ArchiveGrid } from './components/ArchiveGrid';
import { CharacterList } from './components/CharacterList';
import { CharacterDossierModal } from './components/CharacterDossierModal';
import { RelationshipMatrix } from './components/RelationshipMatrix';
import { WorldLoreSection } from './components/WorldLoreSection';
import { LoreSection } from './components/LoreSection';
import { LoreReaderModal } from './components/LoreReaderModal';
import { ContactModal } from './components/ContactModal';
import { GuestbookSection } from './components/GuestbookSection';
import { SearchModal } from './components/SearchModal';
import { FooterSection } from './components/FooterSection';
import { VictorianLockScreen } from './components/VictorianLockScreen';
import { SpotifyMusicPlayer } from './components/SpotifyMusicPlayer';
import { PromptArchiveView } from './components/PromptArchiveView';
import { soundEffects } from './utils/audio';

export default function App() {
  // Lockscreen & Gate State
  const [hasUnlocked, setHasUnlocked] = useState(false);

  // Archive Data & Tab State
  const [activeTab, setActiveTab] = useState<string>('nhan-vat');
  const [characters, setCharacters] = useState<Character[]>(INITIAL_CHARACTERS);
  const [relationships] = useState(INITIAL_RELATIONSHIPS);
  const [worlds] = useState<WorldRealm[]>(INITIAL_WORLDS);
  const [lore] = useState<LoreChapter[]>(INITIAL_LORE);
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>(INITIAL_GUESTBOOK);

  // Interaction State
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [selectedLoreChapter, setSelectedLoreChapter] = useState<LoreChapter | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Social & Engagement State
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(1284);
  const [likedCharIds, setLikedCharIds] = useState<Set<string>>(new Set(['hera-valois']));
  const [bookmarkedLoreIds, setBookmarkedLoreIds] = useState<Set<string>>(new Set(['lore-1']));
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Show temporary toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleToggleFollow = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowerCount((prev) => prev - 1);
      showToast('Đã hủy theo dõi kho lưu trữ.');
    } else {
      setIsFollowing(true);
      setFollowerCount((prev) => prev + 1);
      showToast('✦ Cảm ơn bạn đã theo dõi L’amour est Hera!');
    }
  };

  const handleToggleLikeCharacter = (charId: string) => {
    setLikedCharIds((prev) => {
      const next = new Set(prev);
      if (next.has(charId)) {
        next.delete(charId);
        setCharacters((list) =>
          list.map((c) => (c.id === charId ? { ...c, likes: c.likes - 1 } : c))
        );
        showToast('Đã bỏ yêu thích.');
      } else {
        next.add(charId);
        setCharacters((list) =>
          list.map((c) => (c.id === charId ? { ...c, likes: c.likes + 1 } : c))
        );
        showToast('♥ Đã thêm vào danh sách nhân vật yêu thích!');
      }
      return next;
    });
  };

  const handleToggleBookmarkLore = (loreId: string) => {
    setBookmarkedLoreIds((prev) => {
      const next = new Set(prev);
      if (next.has(loreId)) {
        next.delete(loreId);
        showToast('Đã gỡ dấu trang.');
      } else {
        next.add(loreId);
        showToast('🔖 Đã đánh dấu chương sách.');
      }
      return next;
    });
  };

  const handleAddGuestbook = (entryData: Omit<GuestbookEntry, 'id' | 'date'>) => {
    const newEntry: GuestbookEntry = {
      ...entryData,
      id: `gb-${Date.now()}`,
      date: 'Hôm nay'
    };
    setGuestbook([newEntry, ...guestbook]);
    showToast('✦ Bức thư của bạn đã được ghi vào Sổ Lưu Bút!');
  };

  const handleSelectCharacterById = (id: string) => {
    const found = characters.find((c) => c.id === id);
    if (found) {
      setSelectedCharacter(found);
    }
  };

  const handleToggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    soundEffects.isMuted = newMuted;
    showToast(newMuted ? 'Đã tắt âm thanh hiệu ứng.' : 'Đã bật âm thanh cổ điển.');
  };

  // Keyboard shortcut Ctrl+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF8F3] text-[#4D4449] selection:bg-[#FBE3EC] selection:text-[#4D4449] font-montserrat">

      {/* =========================================================
          MÀN HÌNH KHÓA HOÀNG GIA / VÀO THAM QUAN (Victorian Lockscreen)
         ========================================================= */}
      {!hasUnlocked ? (
        <VictorianLockScreen
          onEnterArchive={() => {
            setHasUnlocked(true);
            setActiveTab('nhan-vat');
            showToast('✦ Chào mừng bạn đã bước vào Thư Viện Nhân Vật L’Amour est Hera!');
          }}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      ) : (
        <PromptArchiveView
          characters={characters}
          onSelectCharacter={() => {}}
          onOpenContact={() => setIsContactOpen(true)}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          activeNavTab={activeTab}
          onTabChange={(t) => setActiveTab(t)}
        />
      )}

      {/* =========================================================
          INTERACTIVE MODALS & OVERLAYS
         ========================================================= */}

      {/* Character Dossier Modal */}
      <CharacterDossierModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
        relationships={relationships}
        onSelectCharacterById={handleSelectCharacterById}
        isLiked={selectedCharacter ? likedCharIds.has(selectedCharacter.id) : false}
        onToggleLike={handleToggleLikeCharacter}
      />

      {/* Lore Reader Book Modal */}
      <LoreReaderModal
        chapter={selectedLoreChapter}
        allChapters={lore}
        onClose={() => setSelectedLoreChapter(null)}
        onSelectChapter={(ch) => setSelectedLoreChapter(ch)}
        isBookmarked={selectedLoreChapter ? bookmarkedLoreIds.has(selectedLoreChapter.id) : false}
        onToggleBookmark={handleToggleBookmarkLore}
      />

      {/* Contact & Tribute Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        characters={characters}
        worlds={worlds}
        lore={lore}
        relationships={relationships}
        onSelectCharacter={(c) => setSelectedCharacter(c)}
        onSelectLore={(l) => setSelectedLoreChapter(l)}
        onSelectTab={(t) => setActiveTab(t)}
      />

      {/* Lana Del Rey Spotify Soundtrack Player on Top-Left */}
      <SpotifyMusicPlayer isLockScreen={!hasUnlocked} position="top-left" />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-[#E2CFA9] bg-[#FFFCFA] px-4 py-3 text-xs font-semibold text-[#4D4449] shadow-[0_18px_50px_rgba(118,99,110,0.2)] animate-bounce">
          {toastMessage}
        </div>
      )}

    </div>
  );
}
