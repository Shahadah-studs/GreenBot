interface Vector2D {
  x: number;
  y: number;
}

class GreenBot {
  private botEl: HTMLElement;
  private headEl: HTMLElement;
  private eyesEl: HTMLElement;
  private bubbleEl: HTMLElement;

  private currentPos: Vector2D;
  private targetPos: Vector2D;
  private mousePos: Vector2D;
  private keysPressed: Set<string> = new Set();

  private readonly walkSpeed = 4.2;
  private isWalking = false;
  private greetTimeout: number | undefined;

  private readonly greetings: string[] = [
    "Beep! Hi, I'm GreenBot!",
    "Systems green and ready!",
    "Where are we walking next?",
    "Boop! Navy & emerald power!",
 "Beep! How are you now?",
  ];

  constructor() {
    this.botEl = this.getElement("greenbot");
    this.headEl = this.getElement("head");
    this.eyesEl = this.getElement("eyes");
    this.bubbleEl = this.getElement("speech-bubble");

    this.currentPos = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    this.targetPos = { ...this.currentPos };
    this.mousePos = { ...this.currentPos };

    this.bindEvents();
    this.updateDOMPosition();
    requestAnimationFrame(() => this.loop());
  }

  private getElement(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) {
      throw new Error(`Required element #${id} not found.`);
    }
    return el;
  }

  private bindEvents(): void {
    window.addEventListener("mousemove", (e: MouseEvent) => {
      this.mousePos.x = e.clientX;
      this.mousePos.y = e.clientY;
    });

    this.botEl.addEventListener("click", (e: MouseEvent) => {
      e.stopPropagation();
      this.sayHello();
    });

    window.addEventListener("click", (e: MouseEvent) => {
      this.targetPos.x = this.clamp(e.clientX, 80, window.innerWidth - 80);
      this.targetPos.y = this.clamp(e.clientY, 130, window.innerHeight - 110);
    });

    window.addEventListener("keydown", (e: KeyboardEvent) => {
      this.keysPressed.add(e.key);
    });

    window.addEventListener("keyup", (e: KeyboardEvent) => {
      this.keysPressed.delete(e.key);
    });

    window.addEventListener("resize", () => {
      this.currentPos.x = this.clamp(this.currentPos.x, 80, window.innerWidth - 80);
      this.currentPos.y = this.clamp(this.currentPos.y, 130, window.innerHeight - 110);
      this.targetPos = { ...this.currentPos };
    });
  }

  private sayHello(): void {
    const line = this.greetings[Math.floor(Math.random() * this.greetings.length)];
    this.bubbleEl.textContent = line;
    this.bubbleEl.classList.remove("hidden");
    this.botEl.classList.add("happy");

    if (this.greetTimeout !== undefined) {
      window.clearTimeout(this.greetTimeout);
    }

    this.greetTimeout = window.setTimeout(() => {
      this.bubbleEl.classList.add("hidden");
      this.botEl.classList.remove("happy");
    }, 2000);
  }

  private clamp(val: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, val));
  }

  private handleKeyboardInput(): void {
    let dx = 0;
    let dy = 0;

    if (this.keysPressed.has("ArrowUp") || this.keysPressed.has("w")) dy -= 1;
    if (this.keysPressed.has("ArrowDown") || this.keysPressed.has("s")) dy += 1;
    if (this.keysPressed.has("ArrowLeft") || this.keysPressed.has("a")) dx -= 1;
    if (this.keysPressed.has("ArrowRight") || this.keysPressed.has("d")) dx += 1;

    if (dx !== 0 || dy !== 0) {
      const length = Math.hypot(dx, dy);
      this.targetPos.x = this.clamp(
        this.currentPos.x + (dx / length) * 20,
        80,
        window.innerWidth - 80
      );
      this.targetPos.y = this.clamp(
        this.currentPos.y + (dy / length) * 20,
        130,
        window.innerHeight - 110
      );
    }
  }

  private updateMovement(): void {
    this.handleKeyboardInput();

    const dx = this.targetPos.x - this.currentPos.x;
    const dy = this.targetPos.y - this.currentPos.y;
    const distance = Math.hypot(dx, dy);

    if (distance > 3) {
      this.currentPos.x += (dx / distance) * this.walkSpeed;
      this.currentPos.y += (dy / distance) * this.walkSpeed;
      this.setWalkingState(true);
    } else {
      this.currentPos.x = this.targetPos.x;
      this.currentPos.y = this.targetPos.y;
      this.setWalkingState(false);
    }

    this.updateDOMPosition();
  }

  private updateLookTracking(): void {
    const dx = this.mousePos.x - this.currentPos.x;
    const dy = this.mousePos.y - (this.currentPos.y - 45);

    const maxEyeOffset = 11;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(Math.hypot(dx, dy) / 25, maxEyeOffset);

    const eyeX = Math.cos(angle) * dist;
    const eyeY = Math.sin(angle) * dist;

    this.eyesEl.style.transform = `translate(${eyeX.toFixed(1)}px, ${eyeY.toFixed(1)}px)`;

    const tiltDeg = this.clamp(dx / 35, -14, 14);
    const liftY = this.clamp(dy / 50, -6, 6);
    this.headEl.style.transform = `translateY(${liftY.toFixed(1)}px) rotate(${tiltDeg.toFixed(1)}deg)`;
  }

  private setWalkingState(walking: boolean): void {
    if (this.isWalking === walking) return;
    this.isWalking = walking;

    if (walking) {
      this.botEl.classList.remove("idle");
      this.botEl.classList.add("walking");
    } else {
      this.botEl.classList.remove("walking");
      this.botEl.classList.add("idle");
    }
  }

  private updateDOMPosition(): void {
    this.botEl.style.left = `${this.currentPos.x}px`;
    this.botEl.style.top = `${this.currentPos.y}px`;
  }

  private loop(): void {
    this.updateMovement();
    this.updateLookTracking();
    requestAnimationFrame(() => this.loop());
  }
}

window.addEventListener("DOMContentLoaded", () => {
  new GreenBot();
});
