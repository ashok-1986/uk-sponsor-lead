declare module "@barba/core" {
  interface BarbaTransition {
    name: string
    leave(data: BarbaTransitionData): Promise<void>
    enter(data: BarbaTransitionData): Promise<void>
  }

  interface BarbaTransitionData {
    current: {
      container: HTMLElement
      url: {
        href: string
      }
    }
    next: {
      container: HTMLElement
      url: {
        href: string
      }
    }
    trigger: HTMLElement | null
  }

  interface BarbaCore {
    init(options: { transitions: BarbaTransition[] }): void
    go(href: string): void
    destroy(): void
  }

  const barba: BarbaCore
  export default barba
}