import { RotateCcw, FastForward } from 'lucide-react'

/**
 * Minimal devotional controls: Replay Darshan in Scene 5 (and anytime),
 * plus Skip Intro during the awakening/reconstruction sequence.
 */
export default function ReplayButton({ onReplay, onSkip, complete }) {
  return (
    <div className="button-row">
      {!complete && (
        <button type="button" className="darshan-btn darshan-btn-secondary" onClick={onSkip}>
          <FastForward size={14} />
          <span>Skip Intro</span>
        </button>
      )}
      <button type="button" className="darshan-btn darshan-btn-primary" onClick={onReplay}>
        <RotateCcw size={14} />
        <span>Replay Darshan</span>
      </button>
    </div>
  )
}
