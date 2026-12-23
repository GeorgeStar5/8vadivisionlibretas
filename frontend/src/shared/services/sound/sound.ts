import { Service } from '@angular/core';

@Service()
export class Sound {
    play(soundFileName: string): void{
        const audio = new Audio(`assets/sounds/${soundFileName}`);
        audio.play();
    }
}
