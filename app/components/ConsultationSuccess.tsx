"use client";

import styles from "../landing.module.css";
import ConsultReservePanel from "./ConsultReservePanel";
import ConsultChatLauncher from "./ConsultChatLauncher";

export default function ConsultationSuccess({
  onClose,
  note = "",
  retry = null,
  chatToken = "",
  chatAutoOpen = false,
}: {
  onClose: () => void;
  note?: string;
  /** 신청과 함께 넣은 예약이 실패했으면 — 여기서 예약만 다시 고른다 (2026-12-10 주말 상담) */
  retry?: { token: string; message: string } | null;
  /** 「AI 채팅으로 바로 상담」 — 신청 응답의 서명 표식 (2026-12-10 주말 상담 2단계) */
  chatToken?: string;
  /** 신청 폼에서 「즉시 채팅 상담」을 골랐으면 채팅을 바로 연다 (2026-12-11) */
  chatAutoOpen?: boolean;
}) {
  return (
    <div className={styles.successOverlay} onClick={onClose}>
      <div className={styles.successCard} role="dialog" aria-modal="true" aria-labelledby="consult-done-title" aria-describedby="consult-done-description" onClick={(event) => event.stopPropagation()}>
        <button type="button" className={styles.successClose} onClick={onClose} aria-label="닫기">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <div className={styles.successIllustration} aria-hidden="true">
          <span className={styles.successSparkle}>✦</span>
          <span className={styles.successDot} />
          <div className={styles.successCheck}>
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none"><path d="m12 24 8 8 17-18" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></svg>
          </div>
        </div>
        <h2 id="consult-done-title" className={styles.successTitle}>상담 신청이<br />완료되었어요</h2>
        <p id="consult-done-description" className={styles.successDescription}>남겨주신 연락처로<br />한평생 담당자가 연락드릴게요.</p>
        {note && <p className={styles.successReserved}>{note}</p>}
        {retry && (
          <ConsultReservePanel
            token={retry.token}
            title="다른 상담 시간을 골라 주세요"
            initialError={retry.message}
            classes={{
              box: styles.retryBox,
              hidden: styles.slotHidden,
              title: styles.optionalFieldLabel,
              titleHint: styles.optionalHint,
              button: styles.formSubmit,
              error: styles.submitError,
              done: styles.successReserved,
              wrap: styles.slotWrap,
              dayRow: styles.slotDays,
              dayChip: styles.slotDay,
              dayChipSel: styles.slotDaySel,
              hourGrid: styles.slotHours,
              hourChip: `${styles.timeChip} ${styles.slotHour}`,
              hourChipSel: styles.timeChipSel,
              hourChipOff: styles.slotOff,
              left: styles.slotLeft,
              anyChip: styles.slotAny,
            }}
          />
        )}
        {chatToken && (
          <ConsultChatLauncher
            token={chatToken}
            autoOpen={chatAutoOpen}
            classes={{
              box: styles.chatBox,
              hidden: styles.slotHidden,
              title: styles.optionalFieldLabel,
              desc: styles.chatDesc,
              button: styles.formSubmit,
              error: styles.submitError,
              overlay: styles.chatOverlay,
              sheet: styles.chatSheet,
              sheetHead: styles.chatHead,
              sheetTitle: styles.chatSheetTitle,
              close: styles.chatClose,
              frame: styles.chatFrame,
            }}
          />
        )}
        <div className={styles.successReassurance}>
          <strong>궁금한 점을 편하게 말씀해주세요.</strong>
          <p>충분히 알아보신 뒤 결정하셔도 괜찮아요.</p>
        </div>
        <button type="button" className={styles.successConfirm} onClick={onClose}>확인했어요</button>
      </div>
    </div>
  );
}
