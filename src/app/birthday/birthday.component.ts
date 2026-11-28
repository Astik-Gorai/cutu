import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';

interface Memory {
  date: string;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-birthday',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './birthday.component.html',
  styleUrls: ['./birthday.component.css']
})
export class Birthday implements AfterViewInit, OnDestroy {

  @ViewChild('birthdayMusic')
  birthdayMusic?: ElementRef<HTMLAudioElement>;

  letterOpened = false;
  musicPlaying = false;
  iceCreamRevealed = false;
  activeHeroPhoto = 0;

  private heroPhotoInterval?: ReturnType<typeof setInterval>;

  heroPhotos = [
    {
      image: 'images/extra-pic2.jpeg',
      caption: 'My favourite smile'
    },
    {
      image: 'images/photo-2.jpg',
      caption: 'A favourite memory of us together'
    },
    {
      image: 'images/extra-pic3.jpeg',
      caption: 'Another little memory together'
    }
  ];

  memories: Memory[] = [
    {
      date: '18 March 2026',
      title: 'The day we first met',
      description:
        'The beginning of our story. One ordinary day that became a beautiful memory I will always keep close to my heart.',
      image: 'images/photo-1.jpg'
    },
    {
      date: '13 May 2026',
      title: 'Our first secret date, bol toh kiser kotha bolchi?',
      description:
        'A little day of our own. One more memory that made our story feel even more special.',
      image: 'images/photo-5.jpg'
    },
    {
      date: 'Our first Durga Pujo',
      title: 'Our first Pujo together',
      description:
        'Our first Durga Pujo, filled with beautiful moments, lovely pictures, and memories worth keeping forever.',
      image: '/images/photo-3.jpg'
    }
  ];

  photos = [
    {
      image: 'images/photo-1.jpg',
      caption: 'A little moment, a big memory'
    },
    {
      image: 'images/photo-2.jpg',
      caption: 'My favourite smile'
    },
    {
      image: 'images/photo-3.jpg',
      caption: 'Our first Durga Pujo'
    },
    {
      image: 'images/photo-4.jpg',
      caption: 'My beautiful Cutu'
    },
    {
      image: 'images/photo-5.jpg',
      caption: 'A little forever'
    }
  ];

  ngAfterViewInit(): void {
    const audio = this.birthdayMusic?.nativeElement;

    if (audio) {
      audio.play()
        .then(() => {
          this.musicPlaying = true;
        })
        .catch(() => {
          this.musicPlaying = false;
        });
    }

    this.heroPhotoInterval = setInterval(() => {
      this.activeHeroPhoto =
        (this.activeHeroPhoto + 1) % this.heroPhotos.length;
    }, 5000);
  }

  toggleMusic(): void {
    const audio = this.birthdayMusic?.nativeElement;

    if (!audio) {
      return;
    }

    if (this.musicPlaying) {
      audio.pause();
      this.musicPlaying = false;
      return;
    }

    audio.play()
      .then(() => {
        this.musicPlaying = true;
      })
      .catch(() => {
        this.musicPlaying = false;
      });
  }

  onMusicEnded(): void {
    this.musicPlaying = false;
  }

  openLetter(): void {
    this.letterOpened = true;
  }

  revealIceCream(): void {
    this.iceCreamRevealed = true;
  }

  closePopups(): void {
    this.letterOpened = false;
    this.iceCreamRevealed = false;
  }

  @HostListener('document:keydown.escape')
  onEscapeKeydown(): void {
    this.closePopups();
  }

  scrollToMemories(): void {
    document.getElementById('memories')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  ngOnDestroy(): void {
    if (this.heroPhotoInterval) {
      clearInterval(this.heroPhotoInterval);
    }

    const audio = this.birthdayMusic?.nativeElement;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }
}