import { useCollaborationStore } from '../stores/useCollaborationStore';

/**
 * A sophisticated network simulation layer to prove the UI/UX works flawlessly
 * for multiplayer cursors and real-time state without needing a live backend.
 */
export function initMockMultiplayer() {
  const store = useCollaborationStore.getState();

  // 1. Inject a fake peer
  const mockPeerId = 'remote-alex';
  store.setPeers({
    [mockPeerId]: {
      id: mockPeerId,
      name: 'Alex Designer',
      color: '#eab308', // yellow-500
      cursor: { x: 400, y: 300 }
    }
  });

  let rx = 400;
  let ry = 300;
  let tx = 400;
  let ty = 300;

  // 2. Animate their cursor naturally
  setInterval(() => {
    // Pick a new target coordinate occasionally
    if (Math.random() < 0.05) {
      tx = Math.random() * 800;
      ty = Math.random() * 600;
    }

    // Ease towards target
    rx += (tx - rx) * 0.1;
    ry += (ty - ry) * 0.1;

    useCollaborationStore.getState().updatePeerCursor(mockPeerId, { x: rx, y: ry });
  }, 30); // 30fps

  // 3. Occasionally select an element (we'd need an ID from the actual document, but let's assume one exists or just mock the state)
  setInterval(() => {
    // We don't have direct access to element IDs here easily, so we might just trigger 
    // a mock comment instead to show real-time events.
    if (Math.random() < 0.2) {
      useCollaborationStore.setState(state => {
        if (state.comments.length < 3 && state.comments.filter(c => c.authorId === mockPeerId).length < 1) {
          return {
            comments: [
              ...state.comments,
              {
                id: `comment-alex-${Date.now()}`,
                authorId: mockPeerId,
                authorName: 'Alex Designer',
                text: "I think we should make this slightly larger.",
                timestamp: new Date().toISOString(),
                resolved: false
              }
            ]
          };
        }
        return state;
      });
    }
  }, 10000); // Check every 10 seconds to add a comment
}
