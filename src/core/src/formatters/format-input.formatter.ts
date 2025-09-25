type inputReplaceHandler = (event: HTMLInputElement) => string

export function formatInput(handler: inputReplaceHandler) {
  return (event: Event) => {
    if (!(event.target instanceof HTMLInputElement)) return
    event.target.value = handler(event.target)
  }
}
