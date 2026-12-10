import { CalendarClock, MessageCircle, Phone } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { STATIC_TEXTS } from '../constants/static';
import { useLanguage } from '../contexts/LanguageContext';

interface LastMinuteBookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Accessible notice shown on /booking when the selected check-in is a
 * last-minute date (see utils/lastMinute.ts): web bookings require more
 * than LAST_MINUTE_LEAD_DAYS of notice, so last-minute guests are directed
 * to WhatsApp or phone contact instead.
 */
export function LastMinuteBookingDialog({ open, onOpenChange }: LastMinuteBookingDialogProps) {
  const { t } = useLanguage();

  const whatsappUrl = `https://wa.me/${STATIC_TEXTS.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
    t('reservas.lastMinute.whatsappMessage')
  )}`;
  const phoneHref = `tel:${STATIC_TEXTS.phone.replace(/\s+/g, '')}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
            <CalendarClock className="w-5 h-5" />
          </div>
          <DialogTitle>{t('reservas.lastMinute.title')}</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {t('reservas.lastMinute.body')}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-all shadow flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t('reservas.contact.whatsapp')}</span>
          </a>
          <a
            href={phoneHref}
            className="w-full py-3 px-4 bg-card hover:bg-muted text-foreground text-sm font-semibold rounded-xl border border-border transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-primary" />
            <span>{t('reservas.contact.call')}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full py-2.5 px-4 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {t('reservas.lastMinute.dismiss')}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}