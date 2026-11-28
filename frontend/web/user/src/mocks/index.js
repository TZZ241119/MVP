export async function startMock() {
  const { worker } = await import('./browser')
  await worker.start({ onUnhandledRequest: 'bypass' })
}
