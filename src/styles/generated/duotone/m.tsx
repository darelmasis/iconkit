import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MIconLight,
  MIconRegular,
  MIconThin,
  MaceIconDefault,
  MaceIconLight,
  MaceIconRegular,
  MaceIconThin,
  MagicIconDefault,
  MagicIconLight,
  MagicIconRegular,
  MagicIconThin,
  MagicWandSparklesIconDefault,
  MagicWandSparklesIconLight,
  MagicWandSparklesIconRegular,
  MagicWandSparklesIconThin,
  MagnetIconDefault,
  MagnetIconLight,
  MagnetIconRegular,
  MagnetIconThin,
  MagnifyingGlassIconDefault,
  MagnifyingGlassIconLight,
  MagnifyingGlassIconRegular,
  MagnifyingGlassIconThin,
  MagnifyingGlassArrowRightIconDefault,
  MagnifyingGlassArrowRightIconLight,
  MagnifyingGlassArrowRightIconRegular,
  MagnifyingGlassArrowRightIconThin,
  MagnifyingGlassArrowsRotateIconDefault,
  MagnifyingGlassArrowsRotateIconLight,
  MagnifyingGlassArrowsRotateIconRegular,
  MagnifyingGlassArrowsRotateIconThin,
  MagnifyingGlassChartIconDefault,
  MagnifyingGlassChartIconLight,
  MagnifyingGlassChartIconRegular,
  MagnifyingGlassChartIconThin,
  MagnifyingGlassDollarIconDefault,
  MagnifyingGlassDollarIconLight,
  MagnifyingGlassDollarIconRegular,
  MagnifyingGlassDollarIconThin,
  MagnifyingGlassLocationIconDefault,
  MagnifyingGlassLocationIconLight,
  MagnifyingGlassLocationIconRegular,
  MagnifyingGlassLocationIconThin,
  MagnifyingGlassMinusIconDefault,
  MagnifyingGlassMinusIconLight,
  MagnifyingGlassMinusIconRegular,
  MagnifyingGlassMinusIconThin,
  MagnifyingGlassMusicIconDefault,
  MagnifyingGlassMusicIconLight,
  MagnifyingGlassMusicIconRegular,
  MagnifyingGlassMusicIconThin,
  MagnifyingGlassPlayIconDefault,
  MagnifyingGlassPlayIconLight,
  MagnifyingGlassPlayIconRegular,
  MagnifyingGlassPlayIconThin,
  MagnifyingGlassPlusIconDefault,
  MagnifyingGlassPlusIconLight,
  MagnifyingGlassPlusIconRegular,
  MagnifyingGlassPlusIconThin,
  MagnifyingGlassWaveformIconDefault,
  MagnifyingGlassWaveformIconLight,
  MagnifyingGlassWaveformIconRegular,
  MagnifyingGlassWaveformIconThin,
  MailForwardIconDefault,
  MailForwardIconLight,
  MailForwardIconRegular,
  MailForwardIconThin,
  MailReplyIconDefault,
  MailReplyIconLight,
  MailReplyIconRegular,
  MailReplyIconThin,
  MailReplyAllIconDefault,
  MailReplyAllIconLight,
  MailReplyAllIconRegular,
  MailReplyAllIconThin,
  MailboxIconDefault,
  MailboxIconLight,
  MailboxIconRegular,
  MailboxIconThin,
  MailboxFlagUpIconDefault,
  MailboxFlagUpIconLight,
  MailboxFlagUpIconRegular,
  MailboxFlagUpIconThin,
  MailboxOpenEmptyIconDefault,
  MailboxOpenEmptyIconLight,
  MailboxOpenEmptyIconRegular,
  MailboxOpenEmptyIconThin,
  MailboxOpenLetterIconDefault,
  MailboxOpenLetterIconLight,
  MailboxOpenLetterIconRegular,
  MailboxOpenLetterIconThin,
  MakiRollIconDefault,
  MakiRollIconLight,
  MakiRollIconRegular,
  MakiRollIconThin,
  MalaysianRinggitSignIconDefault,
  MalaysianRinggitSignIconLight,
  MalaysianRinggitSignIconRegular,
  MalaysianRinggitSignIconThin,
  MaleIconDefault,
  MaleIconLight,
  MaleIconRegular,
  MaleIconThin,
  ManatSignIconDefault,
  ManatSignIconLight,
  ManatSignIconRegular,
  ManatSignIconThin,
  MandolinIconDefault,
  MandolinIconLight,
  MandolinIconRegular,
  MandolinIconThin,
  MangoIconDefault,
  MangoIconLight,
  MangoIconRegular,
  MangoIconThin,
  ManholeIconDefault,
  ManholeIconLight,
  ManholeIconRegular,
  ManholeIconThin,
  MapIconDefault,
  MapIconLight,
  MapIconRegular,
  MapIconThin,
  MapLocationIconDefault,
  MapLocationIconLight,
  MapLocationIconRegular,
  MapLocationIconThin,
  MapLocationDotIconDefault,
  MapLocationDotIconLight,
  MapLocationDotIconRegular,
  MapLocationDotIconThin,
  MapPinIconDefault,
  MapPinIconLight,
  MapPinIconRegular,
  MapPinIconThin,
  MapSignsIconDefault,
  MapSignsIconLight,
  MapSignsIconRegular,
  MapSignsIconThin,
  MarkerIconDefault,
  MarkerIconLight,
  MarkerIconRegular,
  MarkerIconThin,
  MarsIconDefault,
  MarsIconLight,
  MarsIconRegular,
  MarsIconThin,
  MarsAndVenusIconDefault,
  MarsAndVenusIconLight,
  MarsAndVenusIconRegular,
  MarsAndVenusIconThin,
  MarsAndVenusBurstIconDefault,
  MarsAndVenusBurstIconLight,
  MarsAndVenusBurstIconRegular,
  MarsAndVenusBurstIconThin,
  MarsDoubleIconDefault,
  MarsDoubleIconLight,
  MarsDoubleIconRegular,
  MarsDoubleIconThin,
  MarsStrokeIconDefault,
  MarsStrokeIconLight,
  MarsStrokeIconRegular,
  MarsStrokeIconThin,
  MarsStrokeHIconDefault,
  MarsStrokeHIconLight,
  MarsStrokeHIconRegular,
  MarsStrokeHIconThin,
  MarsStrokeUpIconDefault,
  MarsStrokeUpIconLight,
  MarsStrokeUpIconRegular,
  MarsStrokeUpIconThin,
  MaskIconDefault,
  MaskIconLight,
  MaskIconRegular,
  MaskIconThin,
  MaskFaceIconDefault,
  MaskFaceIconLight,
  MaskFaceIconRegular,
  MaskFaceIconThin,
  MaskSnorkelIconDefault,
  MaskSnorkelIconLight,
  MaskSnorkelIconRegular,
  MaskSnorkelIconThin,
  MaskVentilatorIconDefault,
  MaskVentilatorIconLight,
  MaskVentilatorIconRegular,
  MaskVentilatorIconThin,
  MasksTheaterIconDefault,
  MasksTheaterIconLight,
  MasksTheaterIconRegular,
  MasksTheaterIconThin,
  MattressPillowIconDefault,
  MattressPillowIconLight,
  MattressPillowIconRegular,
  MattressPillowIconThin,
  MeatIconDefault,
  MeatIconLight,
  MeatIconRegular,
  MeatIconThin,
  MedalIconDefault,
  MedalIconLight,
  MedalIconRegular,
  MedalIconThin,
  MedkitIconDefault,
  MedkitIconLight,
  MedkitIconRegular,
  MedkitIconThin,
  MeerkatIconDefault,
  MeerkatIconLight,
  MeerkatIconRegular,
  MeerkatIconThin,
  MegaphoneIconDefault,
  MegaphoneIconLight,
  MegaphoneIconRegular,
  MegaphoneIconThin,
  MelonIconDefault,
  MelonIconLight,
  MelonIconRegular,
  MelonIconThin,
  MelonSliceIconDefault,
  MelonSliceIconLight,
  MelonSliceIconRegular,
  MelonSliceIconThin,
  MemoIconDefault,
  MemoIconLight,
  MemoIconRegular,
  MemoIconThin,
  MemoCircleCheckIconDefault,
  MemoCircleCheckIconLight,
  MemoCircleCheckIconRegular,
  MemoCircleCheckIconThin,
  MemoCircleInfoIconDefault,
  MemoCircleInfoIconLight,
  MemoCircleInfoIconRegular,
  MemoCircleInfoIconThin,
  MemoPadIconDefault,
  MemoPadIconLight,
  MemoPadIconRegular,
  MemoPadIconThin,
  MemoryIconDefault,
  MemoryIconLight,
  MemoryIconRegular,
  MemoryIconThin,
  MenorahIconDefault,
  MenorahIconLight,
  MenorahIconRegular,
  MenorahIconThin,
  MercuryIconDefault,
  MercuryIconLight,
  MercuryIconRegular,
  MercuryIconThin,
  MergeIconDefault,
  MergeIconLight,
  MergeIconRegular,
  MergeIconThin,
  MessageArrowUpRightIconDefault,
  MessageArrowUpRightIconLight,
  MessageArrowUpRightIconRegular,
  MessageArrowUpRightIconThin,
  MessageBotIconDefault,
  MessageBotIconLight,
  MessageBotIconRegular,
  MessageBotIconThin,
  MessageCodeIconDefault,
  MessageCodeIconLight,
  MessageCodeIconRegular,
  MessageCodeIconThin,
  MessageDotIconDefault,
  MessageDotIconLight,
  MessageDotIconRegular,
  MessageDotIconThin,
  MessageHeartIconDefault,
  MessageHeartIconLight,
  MessageHeartIconRegular,
  MessageHeartIconThin,
  MessageQuestionIconDefault,
  MessageQuestionIconLight,
  MessageQuestionIconRegular,
  MessageQuestionIconThin,
  MessageSmsIconDefault,
  MessageSmsIconLight,
  MessageSmsIconRegular,
  MessageSmsIconThin,
  MessageWaveformIconDefault,
  MessageWaveformIconLight,
  MessageWaveformIconRegular,
  MessageWaveformIconThin,
  MessagesQuestionIconDefault,
  MessagesQuestionIconLight,
  MessagesQuestionIconRegular,
  MessagesQuestionIconThin,
  MeteorIconDefault,
  MeteorIconLight,
  MeteorIconRegular,
  MeteorIconThin,
  MeterIconDefault,
  MeterIconLight,
  MeterIconRegular,
  MeterIconThin,
  MeterBoltIconDefault,
  MeterBoltIconLight,
  MeterBoltIconRegular,
  MeterBoltIconThin,
  MeterDropletIconDefault,
  MeterDropletIconLight,
  MeterDropletIconRegular,
  MeterDropletIconThin,
  MeterFireIconDefault,
  MeterFireIconLight,
  MeterFireIconRegular,
  MeterFireIconThin,
  MicrochipIconDefault,
  MicrochipIconLight,
  MicrochipIconRegular,
  MicrochipIconThin,
  MicrochipAiIconDefault,
  MicrochipAiIconLight,
  MicrochipAiIconRegular,
  MicrochipAiIconThin,
  MicrophoneIconDefault,
  MicrophoneIconLight,
  MicrophoneIconRegular,
  MicrophoneIconThin,
  MicrophoneAltIconDefault,
  MicrophoneAltIconLight,
  MicrophoneAltIconRegular,
  MicrophoneAltIconThin,
  MicrophoneAltSlashIconDefault,
  MicrophoneAltSlashIconLight,
  MicrophoneAltSlashIconRegular,
  MicrophoneAltSlashIconThin,
  MicrophoneCirclePlusIconDefault,
  MicrophoneCirclePlusIconLight,
  MicrophoneCirclePlusIconRegular,
  MicrophoneCirclePlusIconThin,
  MicrophoneCircleXmarkIconDefault,
  MicrophoneCircleXmarkIconLight,
  MicrophoneCircleXmarkIconRegular,
  MicrophoneCircleXmarkIconThin,
  MicrophoneSignalMeterIconDefault,
  MicrophoneSignalMeterIconLight,
  MicrophoneSignalMeterIconRegular,
  MicrophoneSignalMeterIconThin,
  MicrophoneSlashIconDefault,
  MicrophoneSlashIconLight,
  MicrophoneSlashIconRegular,
  MicrophoneSlashIconThin,
  MicrophoneStandIconDefault,
  MicrophoneStandIconLight,
  MicrophoneStandIconRegular,
  MicrophoneStandIconThin,
  MicroscopeIconDefault,
  MicroscopeIconLight,
  MicroscopeIconRegular,
  MicroscopeIconThin,
  MicrowaveIconDefault,
  MicrowaveIconLight,
  MicrowaveIconRegular,
  MicrowaveIconThin,
  MidiIconDefault,
  MidiIconLight,
  MidiIconRegular,
  MidiIconThin,
  MillSignIconDefault,
  MillSignIconLight,
  MillSignIconRegular,
  MillSignIconThin,
  MinusIconLight,
  MinusIconRegular,
  MinusIconThin,
  MinusOctagonIconDefault,
  MinusOctagonIconLight,
  MinusOctagonIconRegular,
  MinusOctagonIconThin,
  MinusSquareIconDefault,
  MinusSquareIconLight,
  MinusSquareIconRegular,
  MinusSquareIconThin,
  MistletoeIconDefault,
  MistletoeIconLight,
  MistletoeIconRegular,
  MistletoeIconThin,
  MittenIconDefault,
  MittenIconLight,
  MittenIconRegular,
  MittenIconThin,
  MobileIconDefault,
  MobileIconLight,
  MobileIconRegular,
  MobileIconThin,
  MobileAltIconDefault,
  MobileAltIconLight,
  MobileAltIconRegular,
  MobileAltIconThin,
  MobileAndroidAltIconDefault,
  MobileAndroidAltIconLight,
  MobileAndroidAltIconRegular,
  MobileAndroidAltIconThin,
  MobileArrowDownIconDefault,
  MobileArrowDownIconLight,
  MobileArrowDownIconRegular,
  MobileArrowDownIconThin,
  MobileButtonIconDefault,
  MobileButtonIconLight,
  MobileButtonIconRegular,
  MobileButtonIconThin,
  MobileIphoneIconDefault,
  MobileIphoneIconLight,
  MobileIphoneIconRegular,
  MobileIphoneIconThin,
  MobileRetroIconDefault,
  MobileRetroIconLight,
  MobileRetroIconRegular,
  MobileRetroIconThin,
  MobileRotateIconDefault,
  MobileRotateIconLight,
  MobileRotateIconRegular,
  MobileRotateIconThin,
  MobileRotateReverseIconDefault,
  MobileRotateReverseIconLight,
  MobileRotateReverseIconRegular,
  MobileRotateReverseIconThin,
  MobileSignalIconDefault,
  MobileSignalIconLight,
  MobileSignalIconRegular,
  MobileSignalIconThin,
  MobileSignalOutIconDefault,
  MobileSignalOutIconLight,
  MobileSignalOutIconRegular,
  MobileSignalOutIconThin,
  MobileSlashIconDefault,
  MobileSlashIconLight,
  MobileSlashIconRegular,
  MobileSlashIconThin,
  MobileVibrateIconDefault,
  MobileVibrateIconLight,
  MobileVibrateIconRegular,
  MobileVibrateIconThin,
  MobileVibrateSlashIconDefault,
  MobileVibrateSlashIconLight,
  MobileVibrateSlashIconRegular,
  MobileVibrateSlashIconThin,
  MoneyBillIconDefault,
  MoneyBillIconLight,
  MoneyBillIconRegular,
  MoneyBillIconThin,
  MoneyBill1IconDefault,
  MoneyBill1IconLight,
  MoneyBill1IconRegular,
  MoneyBill1IconThin,
  MoneyBill1WaveIconDefault,
  MoneyBill1WaveIconLight,
  MoneyBill1WaveIconRegular,
  MoneyBill1WaveIconThin,
  MoneyBillSimpleIconDefault,
  MoneyBillSimpleIconLight,
  MoneyBillSimpleIconRegular,
  MoneyBillSimpleIconThin,
  MoneyBillSimpleWaveIconDefault,
  MoneyBillSimpleWaveIconLight,
  MoneyBillSimpleWaveIconRegular,
  MoneyBillSimpleWaveIconThin,
  MoneyBillTransferIconDefault,
  MoneyBillTransferIconLight,
  MoneyBillTransferIconRegular,
  MoneyBillTransferIconThin,
  MoneyBillTrendUpIconDefault,
  MoneyBillTrendUpIconLight,
  MoneyBillTrendUpIconRegular,
  MoneyBillTrendUpIconThin,
  MoneyBillWaveIconDefault,
  MoneyBillWaveIconLight,
  MoneyBillWaveIconRegular,
  MoneyBillWaveIconThin,
  MoneyBillWheatIconDefault,
  MoneyBillWheatIconLight,
  MoneyBillWheatIconRegular,
  MoneyBillWheatIconThin,
  MoneyBillsIconDefault,
  MoneyBillsIconLight,
  MoneyBillsIconRegular,
  MoneyBillsIconThin,
  MoneyBillsAltIconDefault,
  MoneyBillsAltIconLight,
  MoneyBillsAltIconRegular,
  MoneyBillsAltIconThin,
  MoneyCheckIconDefault,
  MoneyCheckIconLight,
  MoneyCheckIconRegular,
  MoneyCheckIconThin,
  MoneyCheckAltIconDefault,
  MoneyCheckAltIconLight,
  MoneyCheckAltIconRegular,
  MoneyCheckAltIconThin,
  MoneyCheckDollarPenIconDefault,
  MoneyCheckDollarPenIconLight,
  MoneyCheckDollarPenIconRegular,
  MoneyCheckDollarPenIconThin,
  MoneyCheckEditIconDefault,
  MoneyCheckEditIconLight,
  MoneyCheckEditIconRegular,
  MoneyCheckEditIconThin,
  MoneyFromBracketIconDefault,
  MoneyFromBracketIconLight,
  MoneyFromBracketIconRegular,
  MoneyFromBracketIconThin,
  MoneySimpleFromBracketIconDefault,
  MoneySimpleFromBracketIconLight,
  MoneySimpleFromBracketIconRegular,
  MoneySimpleFromBracketIconThin,
  MonitorHeartRateIconDefault,
  MonitorHeartRateIconLight,
  MonitorHeartRateIconRegular,
  MonitorHeartRateIconThin,
  MonkeyIconDefault,
  MonkeyIconLight,
  MonkeyIconRegular,
  MonkeyIconThin,
  MonumentIconDefault,
  MonumentIconLight,
  MonumentIconRegular,
  MonumentIconThin,
  MoonIconLight,
  MoonIconRegular,
  MoonIconThin,
  MoonCloudIconDefault,
  MoonCloudIconLight,
  MoonCloudIconRegular,
  MoonCloudIconThin,
  MoonFirstQuarterIconDefault,
  MoonFirstQuarterIconLight,
  MoonFirstQuarterIconRegular,
  MoonFirstQuarterIconThin,
  MoonFirstQuarterInverseIconDefault,
  MoonFirstQuarterInverseIconLight,
  MoonFirstQuarterInverseIconRegular,
  MoonFirstQuarterInverseIconThin,
  MoonFullIconDefault,
  MoonFullIconLight,
  MoonFullIconRegular,
  MoonFullIconThin,
  MoonFullInverseIconDefault,
  MoonFullInverseIconLight,
  MoonFullInverseIconRegular,
  MoonFullInverseIconThin,
  MoonStarIconDefault,
  MoonStarIconLight,
  MoonStarIconRegular,
  MoonStarIconThin,
  MoonStarsIconDefault,
  MoonStarsIconLight,
  MoonStarsIconRegular,
  MoonStarsIconThin,
  MoonWaningCrescentIconDefault,
  MoonWaningCrescentIconLight,
  MoonWaningCrescentIconRegular,
  MoonWaningCrescentIconThin,
  MoonWaningCrescentInverseIconDefault,
  MoonWaningCrescentInverseIconLight,
  MoonWaningCrescentInverseIconRegular,
  MoonWaningCrescentInverseIconThin,
  MoonWaningGibbousIconDefault,
  MoonWaningGibbousIconLight,
  MoonWaningGibbousIconRegular,
  MoonWaningGibbousIconThin,
  MoonWaningGibbousInverseIconDefault,
  MoonWaningGibbousInverseIconLight,
  MoonWaningGibbousInverseIconRegular,
  MoonWaningGibbousInverseIconThin,
  MopedIconDefault,
  MopedIconLight,
  MopedIconRegular,
  MopedIconThin,
  MortarPestleIconDefault,
  MortarPestleIconLight,
  MortarPestleIconRegular,
  MortarPestleIconThin,
  MosqueIconDefault,
  MosqueIconLight,
  MosqueIconRegular,
  MosqueIconThin,
  MosquitoIconDefault,
  MosquitoIconLight,
  MosquitoIconRegular,
  MosquitoIconThin,
  MosquitoNetIconDefault,
  MosquitoNetIconLight,
  MosquitoNetIconRegular,
  MosquitoNetIconThin,
  MotorcycleIconDefault,
  MotorcycleIconLight,
  MotorcycleIconRegular,
  MotorcycleIconThin,
  MoundIconLight,
  MoundIconRegular,
  MoundIconThin,
  MountainIconDefault,
  MountainIconLight,
  MountainIconRegular,
  MountainIconThin,
  MountainCityIconDefault,
  MountainCityIconLight,
  MountainCityIconRegular,
  MountainCityIconThin,
  MountainSunIconDefault,
  MountainSunIconLight,
  MountainSunIconRegular,
  MountainSunIconThin,
  MountainsIconDefault,
  MountainsIconLight,
  MountainsIconRegular,
  MountainsIconThin,
  MouseFieldIconDefault,
  MouseFieldIconLight,
  MouseFieldIconRegular,
  MouseFieldIconThin,
  Mp3PlayerIconDefault,
  Mp3PlayerIconLight,
  Mp3PlayerIconRegular,
  Mp3PlayerIconThin,
  MugIconDefault,
  MugIconLight,
  MugIconRegular,
  MugIconThin,
  MugHotIconDefault,
  MugHotIconLight,
  MugHotIconRegular,
  MugHotIconThin,
  MugMarshmallowsIconDefault,
  MugMarshmallowsIconLight,
  MugMarshmallowsIconRegular,
  MugMarshmallowsIconThin,
  MugTeaIconDefault,
  MugTeaIconLight,
  MugTeaIconRegular,
  MugTeaIconThin,
  MugTeaSaucerIconDefault,
  MugTeaSaucerIconLight,
  MugTeaSaucerIconRegular,
  MugTeaSaucerIconThin,
  MushroomIconDefault,
  MushroomIconLight,
  MushroomIconRegular,
  MushroomIconThin,
  MusicIconDefault,
  MusicIconLight,
  MusicIconRegular,
  MusicIconThin,
  MusicAltIconDefault,
  MusicAltIconLight,
  MusicAltIconRegular,
  MusicAltIconThin,
  MusicAltSlashIconDefault,
  MusicAltSlashIconLight,
  MusicAltSlashIconRegular,
  MusicAltSlashIconThin,
  MusicMagnifyingGlassIconDefault,
  MusicMagnifyingGlassIconLight,
  MusicMagnifyingGlassIconRegular,
  MusicMagnifyingGlassIconThin,
  MusicSlashIconDefault,
  MusicSlashIconLight,
  MusicSlashIconRegular,
  MusicSlashIconThin,
  MustacheIconDefault,
  MustacheIconLight,
  MustacheIconRegular,
  MustacheIconThin,
} from "../../../icons/static/duotone/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MVariants = {
  "light": MIconLight,
  "regular": MIconRegular,
  "thin": MIconThin,
};

export const MIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MVariants[variant as keyof typeof MVariants]
      ?? MVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MIcon instead. */
export { MIcon as M };

const MaceVariants = {
  "default": MaceIconDefault,
  "light": MaceIconLight,
  "regular": MaceIconRegular,
  "thin": MaceIconThin,
};

export const MaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaceVariants[variant as keyof typeof MaceVariants]
      ?? MaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaceIcon instead. */
export { MaceIcon as Mace };

const MagicVariants = {
  "default": MagicIconDefault,
  "light": MagicIconLight,
  "regular": MagicIconRegular,
  "thin": MagicIconThin,
};

export const MagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicVariants[variant as keyof typeof MagicVariants]
      ?? MagicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicIcon instead. */
export { MagicIcon as Magic };

const MagicWandSparklesVariants = {
  "default": MagicWandSparklesIconDefault,
  "light": MagicWandSparklesIconLight,
  "regular": MagicWandSparklesIconRegular,
  "thin": MagicWandSparklesIconThin,
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicWandSparklesVariants[variant as keyof typeof MagicWandSparklesVariants]
      ?? MagicWandSparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicWandSparklesIcon instead. */
export { MagicWandSparklesIcon as MagicWandSparkles };

const MagnetVariants = {
  "default": MagnetIconDefault,
  "light": MagnetIconLight,
  "regular": MagnetIconRegular,
  "thin": MagnetIconThin,
};

export const MagnetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnetVariants[variant as keyof typeof MagnetVariants]
      ?? MagnetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnetIcon instead. */
export { MagnetIcon as Magnet };

const MagnifyingGlassVariants = {
  "default": MagnifyingGlassIconDefault,
  "light": MagnifyingGlassIconLight,
  "regular": MagnifyingGlassIconRegular,
  "thin": MagnifyingGlassIconThin,
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassVariants[variant as keyof typeof MagnifyingGlassVariants]
      ?? MagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassIcon instead. */
export { MagnifyingGlassIcon as MagnifyingGlass };

const MagnifyingGlassArrowRightVariants = {
  "default": MagnifyingGlassArrowRightIconDefault,
  "light": MagnifyingGlassArrowRightIconLight,
  "regular": MagnifyingGlassArrowRightIconRegular,
  "thin": MagnifyingGlassArrowRightIconThin,
};

export const MagnifyingGlassArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassArrowRightVariants[variant as keyof typeof MagnifyingGlassArrowRightVariants]
      ?? MagnifyingGlassArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassArrowRightIcon instead. */
export { MagnifyingGlassArrowRightIcon as MagnifyingGlassArrowRight };

const MagnifyingGlassArrowsRotateVariants = {
  "default": MagnifyingGlassArrowsRotateIconDefault,
  "light": MagnifyingGlassArrowsRotateIconLight,
  "regular": MagnifyingGlassArrowsRotateIconRegular,
  "thin": MagnifyingGlassArrowsRotateIconThin,
};

export const MagnifyingGlassArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassArrowsRotateVariants[variant as keyof typeof MagnifyingGlassArrowsRotateVariants]
      ?? MagnifyingGlassArrowsRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassArrowsRotateIcon instead. */
export { MagnifyingGlassArrowsRotateIcon as MagnifyingGlassArrowsRotate };

const MagnifyingGlassChartVariants = {
  "default": MagnifyingGlassChartIconDefault,
  "light": MagnifyingGlassChartIconLight,
  "regular": MagnifyingGlassChartIconRegular,
  "thin": MagnifyingGlassChartIconThin,
};

export const MagnifyingGlassChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassChartVariants[variant as keyof typeof MagnifyingGlassChartVariants]
      ?? MagnifyingGlassChartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassChartIcon instead. */
export { MagnifyingGlassChartIcon as MagnifyingGlassChart };

const MagnifyingGlassDollarVariants = {
  "default": MagnifyingGlassDollarIconDefault,
  "light": MagnifyingGlassDollarIconLight,
  "regular": MagnifyingGlassDollarIconRegular,
  "thin": MagnifyingGlassDollarIconThin,
};

export const MagnifyingGlassDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassDollarVariants[variant as keyof typeof MagnifyingGlassDollarVariants]
      ?? MagnifyingGlassDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassDollarIcon instead. */
export { MagnifyingGlassDollarIcon as MagnifyingGlassDollar };

const MagnifyingGlassLocationVariants = {
  "default": MagnifyingGlassLocationIconDefault,
  "light": MagnifyingGlassLocationIconLight,
  "regular": MagnifyingGlassLocationIconRegular,
  "thin": MagnifyingGlassLocationIconThin,
};

export const MagnifyingGlassLocationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassLocationVariants[variant as keyof typeof MagnifyingGlassLocationVariants]
      ?? MagnifyingGlassLocationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassLocationIcon instead. */
export { MagnifyingGlassLocationIcon as MagnifyingGlassLocation };

const MagnifyingGlassMinusVariants = {
  "default": MagnifyingGlassMinusIconDefault,
  "light": MagnifyingGlassMinusIconLight,
  "regular": MagnifyingGlassMinusIconRegular,
  "thin": MagnifyingGlassMinusIconThin,
};

export const MagnifyingGlassMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassMinusVariants[variant as keyof typeof MagnifyingGlassMinusVariants]
      ?? MagnifyingGlassMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassMinusIcon instead. */
export { MagnifyingGlassMinusIcon as MagnifyingGlassMinus };

const MagnifyingGlassMusicVariants = {
  "default": MagnifyingGlassMusicIconDefault,
  "light": MagnifyingGlassMusicIconLight,
  "regular": MagnifyingGlassMusicIconRegular,
  "thin": MagnifyingGlassMusicIconThin,
};

export const MagnifyingGlassMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassMusicVariants[variant as keyof typeof MagnifyingGlassMusicVariants]
      ?? MagnifyingGlassMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassMusicIcon instead. */
export { MagnifyingGlassMusicIcon as MagnifyingGlassMusic };

const MagnifyingGlassPlayVariants = {
  "default": MagnifyingGlassPlayIconDefault,
  "light": MagnifyingGlassPlayIconLight,
  "regular": MagnifyingGlassPlayIconRegular,
  "thin": MagnifyingGlassPlayIconThin,
};

export const MagnifyingGlassPlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassPlayVariants[variant as keyof typeof MagnifyingGlassPlayVariants]
      ?? MagnifyingGlassPlayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassPlayIcon instead. */
export { MagnifyingGlassPlayIcon as MagnifyingGlassPlay };

const MagnifyingGlassPlusVariants = {
  "default": MagnifyingGlassPlusIconDefault,
  "light": MagnifyingGlassPlusIconLight,
  "regular": MagnifyingGlassPlusIconRegular,
  "thin": MagnifyingGlassPlusIconThin,
};

export const MagnifyingGlassPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassPlusVariants[variant as keyof typeof MagnifyingGlassPlusVariants]
      ?? MagnifyingGlassPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassPlusIcon instead. */
export { MagnifyingGlassPlusIcon as MagnifyingGlassPlus };

const MagnifyingGlassWaveformVariants = {
  "default": MagnifyingGlassWaveformIconDefault,
  "light": MagnifyingGlassWaveformIconLight,
  "regular": MagnifyingGlassWaveformIconRegular,
  "thin": MagnifyingGlassWaveformIconThin,
};

export const MagnifyingGlassWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassWaveformVariants[variant as keyof typeof MagnifyingGlassWaveformVariants]
      ?? MagnifyingGlassWaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassWaveformIcon instead. */
export { MagnifyingGlassWaveformIcon as MagnifyingGlassWaveform };

const MailForwardVariants = {
  "default": MailForwardIconDefault,
  "light": MailForwardIconLight,
  "regular": MailForwardIconRegular,
  "thin": MailForwardIconThin,
};

export const MailForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailForwardVariants[variant as keyof typeof MailForwardVariants]
      ?? MailForwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailForwardIcon instead. */
export { MailForwardIcon as MailForward };

const MailReplyVariants = {
  "default": MailReplyIconDefault,
  "light": MailReplyIconLight,
  "regular": MailReplyIconRegular,
  "thin": MailReplyIconThin,
};

export const MailReplyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailReplyVariants[variant as keyof typeof MailReplyVariants]
      ?? MailReplyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailReplyIcon instead. */
export { MailReplyIcon as MailReply };

const MailReplyAllVariants = {
  "default": MailReplyAllIconDefault,
  "light": MailReplyAllIconLight,
  "regular": MailReplyAllIconRegular,
  "thin": MailReplyAllIconThin,
};

export const MailReplyAllIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailReplyAllVariants[variant as keyof typeof MailReplyAllVariants]
      ?? MailReplyAllVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailReplyAllIcon instead. */
export { MailReplyAllIcon as MailReplyAll };

const MailboxVariants = {
  "default": MailboxIconDefault,
  "light": MailboxIconLight,
  "regular": MailboxIconRegular,
  "thin": MailboxIconThin,
};

export const MailboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailboxVariants[variant as keyof typeof MailboxVariants]
      ?? MailboxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailboxIcon instead. */
export { MailboxIcon as Mailbox };

const MailboxFlagUpVariants = {
  "default": MailboxFlagUpIconDefault,
  "light": MailboxFlagUpIconLight,
  "regular": MailboxFlagUpIconRegular,
  "thin": MailboxFlagUpIconThin,
};

export const MailboxFlagUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailboxFlagUpVariants[variant as keyof typeof MailboxFlagUpVariants]
      ?? MailboxFlagUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailboxFlagUpIcon instead. */
export { MailboxFlagUpIcon as MailboxFlagUp };

const MailboxOpenEmptyVariants = {
  "default": MailboxOpenEmptyIconDefault,
  "light": MailboxOpenEmptyIconLight,
  "regular": MailboxOpenEmptyIconRegular,
  "thin": MailboxOpenEmptyIconThin,
};

export const MailboxOpenEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailboxOpenEmptyVariants[variant as keyof typeof MailboxOpenEmptyVariants]
      ?? MailboxOpenEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailboxOpenEmptyIcon instead. */
export { MailboxOpenEmptyIcon as MailboxOpenEmpty };

const MailboxOpenLetterVariants = {
  "default": MailboxOpenLetterIconDefault,
  "light": MailboxOpenLetterIconLight,
  "regular": MailboxOpenLetterIconRegular,
  "thin": MailboxOpenLetterIconThin,
};

export const MailboxOpenLetterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailboxOpenLetterVariants[variant as keyof typeof MailboxOpenLetterVariants]
      ?? MailboxOpenLetterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailboxOpenLetterIcon instead. */
export { MailboxOpenLetterIcon as MailboxOpenLetter };

const MakiRollVariants = {
  "default": MakiRollIconDefault,
  "light": MakiRollIconLight,
  "regular": MakiRollIconRegular,
  "thin": MakiRollIconThin,
};

export const MakiRollIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MakiRollVariants[variant as keyof typeof MakiRollVariants]
      ?? MakiRollVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MakiRollIcon instead. */
export { MakiRollIcon as MakiRoll };

const MalaysianRinggitSignVariants = {
  "default": MalaysianRinggitSignIconDefault,
  "light": MalaysianRinggitSignIconLight,
  "regular": MalaysianRinggitSignIconRegular,
  "thin": MalaysianRinggitSignIconThin,
};

export const MalaysianRinggitSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MalaysianRinggitSignVariants[variant as keyof typeof MalaysianRinggitSignVariants]
      ?? MalaysianRinggitSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MalaysianRinggitSignIcon instead. */
export { MalaysianRinggitSignIcon as MalaysianRinggitSign };

const MaleVariants = {
  "default": MaleIconDefault,
  "light": MaleIconLight,
  "regular": MaleIconRegular,
  "thin": MaleIconThin,
};

export const MaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaleVariants[variant as keyof typeof MaleVariants]
      ?? MaleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaleIcon instead. */
export { MaleIcon as Male };

const ManatSignVariants = {
  "default": ManatSignIconDefault,
  "light": ManatSignIconLight,
  "regular": ManatSignIconRegular,
  "thin": ManatSignIconThin,
};

export const ManatSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ManatSignVariants[variant as keyof typeof ManatSignVariants]
      ?? ManatSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ManatSignIcon instead. */
export { ManatSignIcon as ManatSign };

const MandolinVariants = {
  "default": MandolinIconDefault,
  "light": MandolinIconLight,
  "regular": MandolinIconRegular,
  "thin": MandolinIconThin,
};

export const MandolinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MandolinVariants[variant as keyof typeof MandolinVariants]
      ?? MandolinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MandolinIcon instead. */
export { MandolinIcon as Mandolin };

const MangoVariants = {
  "default": MangoIconDefault,
  "light": MangoIconLight,
  "regular": MangoIconRegular,
  "thin": MangoIconThin,
};

export const MangoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MangoVariants[variant as keyof typeof MangoVariants]
      ?? MangoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MangoIcon instead. */
export { MangoIcon as Mango };

const ManholeVariants = {
  "default": ManholeIconDefault,
  "light": ManholeIconLight,
  "regular": ManholeIconRegular,
  "thin": ManholeIconThin,
};

export const ManholeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ManholeVariants[variant as keyof typeof ManholeVariants]
      ?? ManholeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ManholeIcon instead. */
export { ManholeIcon as Manhole };

const MapVariants = {
  "default": MapIconDefault,
  "light": MapIconLight,
  "regular": MapIconRegular,
  "thin": MapIconThin,
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapVariants[variant as keyof typeof MapVariants]
      ?? MapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapIcon instead. */
export { MapIcon as Map };

const MapLocationVariants = {
  "default": MapLocationIconDefault,
  "light": MapLocationIconLight,
  "regular": MapLocationIconRegular,
  "thin": MapLocationIconThin,
};

export const MapLocationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapLocationVariants[variant as keyof typeof MapLocationVariants]
      ?? MapLocationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapLocationIcon instead. */
export { MapLocationIcon as MapLocation };

const MapLocationDotVariants = {
  "default": MapLocationDotIconDefault,
  "light": MapLocationDotIconLight,
  "regular": MapLocationDotIconRegular,
  "thin": MapLocationDotIconThin,
};

export const MapLocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapLocationDotVariants[variant as keyof typeof MapLocationDotVariants]
      ?? MapLocationDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapLocationDotIcon instead. */
export { MapLocationDotIcon as MapLocationDot };

const MapPinVariants = {
  "default": MapPinIconDefault,
  "light": MapPinIconLight,
  "regular": MapPinIconRegular,
  "thin": MapPinIconThin,
};

export const MapPinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapPinVariants[variant as keyof typeof MapPinVariants]
      ?? MapPinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapPinIcon instead. */
export { MapPinIcon as MapPin };

const MapSignsVariants = {
  "default": MapSignsIconDefault,
  "light": MapSignsIconLight,
  "regular": MapSignsIconRegular,
  "thin": MapSignsIconThin,
};

export const MapSignsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapSignsVariants[variant as keyof typeof MapSignsVariants]
      ?? MapSignsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapSignsIcon instead. */
export { MapSignsIcon as MapSigns };

const MarkerVariants = {
  "default": MarkerIconDefault,
  "light": MarkerIconLight,
  "regular": MarkerIconRegular,
  "thin": MarkerIconThin,
};

export const MarkerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarkerVariants[variant as keyof typeof MarkerVariants]
      ?? MarkerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarkerIcon instead. */
export { MarkerIcon as Marker };

const MarsVariants = {
  "default": MarsIconDefault,
  "light": MarsIconLight,
  "regular": MarsIconRegular,
  "thin": MarsIconThin,
};

export const MarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsVariants[variant as keyof typeof MarsVariants]
      ?? MarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsIcon instead. */
export { MarsIcon as Mars };

const MarsAndVenusVariants = {
  "default": MarsAndVenusIconDefault,
  "light": MarsAndVenusIconLight,
  "regular": MarsAndVenusIconRegular,
  "thin": MarsAndVenusIconThin,
};

export const MarsAndVenusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsAndVenusVariants[variant as keyof typeof MarsAndVenusVariants]
      ?? MarsAndVenusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsAndVenusIcon instead. */
export { MarsAndVenusIcon as MarsAndVenus };

const MarsAndVenusBurstVariants = {
  "default": MarsAndVenusBurstIconDefault,
  "light": MarsAndVenusBurstIconLight,
  "regular": MarsAndVenusBurstIconRegular,
  "thin": MarsAndVenusBurstIconThin,
};

export const MarsAndVenusBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsAndVenusBurstVariants[variant as keyof typeof MarsAndVenusBurstVariants]
      ?? MarsAndVenusBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsAndVenusBurstIcon instead. */
export { MarsAndVenusBurstIcon as MarsAndVenusBurst };

const MarsDoubleVariants = {
  "default": MarsDoubleIconDefault,
  "light": MarsDoubleIconLight,
  "regular": MarsDoubleIconRegular,
  "thin": MarsDoubleIconThin,
};

export const MarsDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsDoubleVariants[variant as keyof typeof MarsDoubleVariants]
      ?? MarsDoubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsDoubleIcon instead. */
export { MarsDoubleIcon as MarsDouble };

const MarsStrokeVariants = {
  "default": MarsStrokeIconDefault,
  "light": MarsStrokeIconLight,
  "regular": MarsStrokeIconRegular,
  "thin": MarsStrokeIconThin,
};

export const MarsStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsStrokeVariants[variant as keyof typeof MarsStrokeVariants]
      ?? MarsStrokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsStrokeIcon instead. */
export { MarsStrokeIcon as MarsStroke };

const MarsStrokeHVariants = {
  "default": MarsStrokeHIconDefault,
  "light": MarsStrokeHIconLight,
  "regular": MarsStrokeHIconRegular,
  "thin": MarsStrokeHIconThin,
};

export const MarsStrokeHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsStrokeHVariants[variant as keyof typeof MarsStrokeHVariants]
      ?? MarsStrokeHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsStrokeHIcon instead. */
export { MarsStrokeHIcon as MarsStrokeH };

const MarsStrokeUpVariants = {
  "default": MarsStrokeUpIconDefault,
  "light": MarsStrokeUpIconLight,
  "regular": MarsStrokeUpIconRegular,
  "thin": MarsStrokeUpIconThin,
};

export const MarsStrokeUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarsStrokeUpVariants[variant as keyof typeof MarsStrokeUpVariants]
      ?? MarsStrokeUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarsStrokeUpIcon instead. */
export { MarsStrokeUpIcon as MarsStrokeUp };

const MaskVariants = {
  "default": MaskIconDefault,
  "light": MaskIconLight,
  "regular": MaskIconRegular,
  "thin": MaskIconThin,
};

export const MaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaskVariants[variant as keyof typeof MaskVariants]
      ?? MaskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaskIcon instead. */
export { MaskIcon as Mask };

const MaskFaceVariants = {
  "default": MaskFaceIconDefault,
  "light": MaskFaceIconLight,
  "regular": MaskFaceIconRegular,
  "thin": MaskFaceIconThin,
};

export const MaskFaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaskFaceVariants[variant as keyof typeof MaskFaceVariants]
      ?? MaskFaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaskFaceIcon instead. */
export { MaskFaceIcon as MaskFace };

const MaskSnorkelVariants = {
  "default": MaskSnorkelIconDefault,
  "light": MaskSnorkelIconLight,
  "regular": MaskSnorkelIconRegular,
  "thin": MaskSnorkelIconThin,
};

export const MaskSnorkelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaskSnorkelVariants[variant as keyof typeof MaskSnorkelVariants]
      ?? MaskSnorkelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaskSnorkelIcon instead. */
export { MaskSnorkelIcon as MaskSnorkel };

const MaskVentilatorVariants = {
  "default": MaskVentilatorIconDefault,
  "light": MaskVentilatorIconLight,
  "regular": MaskVentilatorIconRegular,
  "thin": MaskVentilatorIconThin,
};

export const MaskVentilatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaskVentilatorVariants[variant as keyof typeof MaskVentilatorVariants]
      ?? MaskVentilatorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaskVentilatorIcon instead. */
export { MaskVentilatorIcon as MaskVentilator };

const MasksTheaterVariants = {
  "default": MasksTheaterIconDefault,
  "light": MasksTheaterIconLight,
  "regular": MasksTheaterIconRegular,
  "thin": MasksTheaterIconThin,
};

export const MasksTheaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MasksTheaterVariants[variant as keyof typeof MasksTheaterVariants]
      ?? MasksTheaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MasksTheaterIcon instead. */
export { MasksTheaterIcon as MasksTheater };

const MattressPillowVariants = {
  "default": MattressPillowIconDefault,
  "light": MattressPillowIconLight,
  "regular": MattressPillowIconRegular,
  "thin": MattressPillowIconThin,
};

export const MattressPillowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MattressPillowVariants[variant as keyof typeof MattressPillowVariants]
      ?? MattressPillowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MattressPillowIcon instead. */
export { MattressPillowIcon as MattressPillow };

const MeatVariants = {
  "default": MeatIconDefault,
  "light": MeatIconLight,
  "regular": MeatIconRegular,
  "thin": MeatIconThin,
};

export const MeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeatVariants[variant as keyof typeof MeatVariants]
      ?? MeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeatIcon instead. */
export { MeatIcon as Meat };

const MedalVariants = {
  "default": MedalIconDefault,
  "light": MedalIconLight,
  "regular": MedalIconRegular,
  "thin": MedalIconThin,
};

export const MedalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MedalVariants[variant as keyof typeof MedalVariants]
      ?? MedalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MedalIcon instead. */
export { MedalIcon as Medal };

const MedkitVariants = {
  "default": MedkitIconDefault,
  "light": MedkitIconLight,
  "regular": MedkitIconRegular,
  "thin": MedkitIconThin,
};

export const MedkitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MedkitVariants[variant as keyof typeof MedkitVariants]
      ?? MedkitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MedkitIcon instead. */
export { MedkitIcon as Medkit };

const MeerkatVariants = {
  "default": MeerkatIconDefault,
  "light": MeerkatIconLight,
  "regular": MeerkatIconRegular,
  "thin": MeerkatIconThin,
};

export const MeerkatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeerkatVariants[variant as keyof typeof MeerkatVariants]
      ?? MeerkatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeerkatIcon instead. */
export { MeerkatIcon as Meerkat };

const MegaphoneVariants = {
  "default": MegaphoneIconDefault,
  "light": MegaphoneIconLight,
  "regular": MegaphoneIconRegular,
  "thin": MegaphoneIconThin,
};

export const MegaphoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MegaphoneVariants[variant as keyof typeof MegaphoneVariants]
      ?? MegaphoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MegaphoneIcon instead. */
export { MegaphoneIcon as Megaphone };

const MelonVariants = {
  "default": MelonIconDefault,
  "light": MelonIconLight,
  "regular": MelonIconRegular,
  "thin": MelonIconThin,
};

export const MelonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MelonVariants[variant as keyof typeof MelonVariants]
      ?? MelonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MelonIcon instead. */
export { MelonIcon as Melon };

const MelonSliceVariants = {
  "default": MelonSliceIconDefault,
  "light": MelonSliceIconLight,
  "regular": MelonSliceIconRegular,
  "thin": MelonSliceIconThin,
};

export const MelonSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MelonSliceVariants[variant as keyof typeof MelonSliceVariants]
      ?? MelonSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MelonSliceIcon instead. */
export { MelonSliceIcon as MelonSlice };

const MemoVariants = {
  "default": MemoIconDefault,
  "light": MemoIconLight,
  "regular": MemoIconRegular,
  "thin": MemoIconThin,
};

export const MemoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MemoVariants[variant as keyof typeof MemoVariants]
      ?? MemoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MemoIcon instead. */
export { MemoIcon as Memo };

const MemoCircleCheckVariants = {
  "default": MemoCircleCheckIconDefault,
  "light": MemoCircleCheckIconLight,
  "regular": MemoCircleCheckIconRegular,
  "thin": MemoCircleCheckIconThin,
};

export const MemoCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MemoCircleCheckVariants[variant as keyof typeof MemoCircleCheckVariants]
      ?? MemoCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MemoCircleCheckIcon instead. */
export { MemoCircleCheckIcon as MemoCircleCheck };

const MemoCircleInfoVariants = {
  "default": MemoCircleInfoIconDefault,
  "light": MemoCircleInfoIconLight,
  "regular": MemoCircleInfoIconRegular,
  "thin": MemoCircleInfoIconThin,
};

export const MemoCircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MemoCircleInfoVariants[variant as keyof typeof MemoCircleInfoVariants]
      ?? MemoCircleInfoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MemoCircleInfoIcon instead. */
export { MemoCircleInfoIcon as MemoCircleInfo };

const MemoPadVariants = {
  "default": MemoPadIconDefault,
  "light": MemoPadIconLight,
  "regular": MemoPadIconRegular,
  "thin": MemoPadIconThin,
};

export const MemoPadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MemoPadVariants[variant as keyof typeof MemoPadVariants]
      ?? MemoPadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MemoPadIcon instead. */
export { MemoPadIcon as MemoPad };

const MemoryVariants = {
  "default": MemoryIconDefault,
  "light": MemoryIconLight,
  "regular": MemoryIconRegular,
  "thin": MemoryIconThin,
};

export const MemoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MemoryVariants[variant as keyof typeof MemoryVariants]
      ?? MemoryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MemoryIcon instead. */
export { MemoryIcon as Memory };

const MenorahVariants = {
  "default": MenorahIconDefault,
  "light": MenorahIconLight,
  "regular": MenorahIconRegular,
  "thin": MenorahIconThin,
};

export const MenorahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MenorahVariants[variant as keyof typeof MenorahVariants]
      ?? MenorahVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MenorahIcon instead. */
export { MenorahIcon as Menorah };

const MercuryVariants = {
  "default": MercuryIconDefault,
  "light": MercuryIconLight,
  "regular": MercuryIconRegular,
  "thin": MercuryIconThin,
};

export const MercuryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MercuryVariants[variant as keyof typeof MercuryVariants]
      ?? MercuryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MercuryIcon instead. */
export { MercuryIcon as Mercury };

const MergeVariants = {
  "default": MergeIconDefault,
  "light": MergeIconLight,
  "regular": MergeIconRegular,
  "thin": MergeIconThin,
};

export const MergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MergeVariants[variant as keyof typeof MergeVariants]
      ?? MergeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MergeIcon instead. */
export { MergeIcon as Merge };

const MessageArrowUpRightVariants = {
  "default": MessageArrowUpRightIconDefault,
  "light": MessageArrowUpRightIconLight,
  "regular": MessageArrowUpRightIconRegular,
  "thin": MessageArrowUpRightIconThin,
};

export const MessageArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageArrowUpRightVariants[variant as keyof typeof MessageArrowUpRightVariants]
      ?? MessageArrowUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageArrowUpRightIcon instead. */
export { MessageArrowUpRightIcon as MessageArrowUpRight };

const MessageBotVariants = {
  "default": MessageBotIconDefault,
  "light": MessageBotIconLight,
  "regular": MessageBotIconRegular,
  "thin": MessageBotIconThin,
};

export const MessageBotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageBotVariants[variant as keyof typeof MessageBotVariants]
      ?? MessageBotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageBotIcon instead. */
export { MessageBotIcon as MessageBot };

const MessageCodeVariants = {
  "default": MessageCodeIconDefault,
  "light": MessageCodeIconLight,
  "regular": MessageCodeIconRegular,
  "thin": MessageCodeIconThin,
};

export const MessageCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageCodeVariants[variant as keyof typeof MessageCodeVariants]
      ?? MessageCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageCodeIcon instead. */
export { MessageCodeIcon as MessageCode };

const MessageDotVariants = {
  "default": MessageDotIconDefault,
  "light": MessageDotIconLight,
  "regular": MessageDotIconRegular,
  "thin": MessageDotIconThin,
};

export const MessageDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageDotVariants[variant as keyof typeof MessageDotVariants]
      ?? MessageDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageDotIcon instead. */
export { MessageDotIcon as MessageDot };

const MessageHeartVariants = {
  "default": MessageHeartIconDefault,
  "light": MessageHeartIconLight,
  "regular": MessageHeartIconRegular,
  "thin": MessageHeartIconThin,
};

export const MessageHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageHeartVariants[variant as keyof typeof MessageHeartVariants]
      ?? MessageHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageHeartIcon instead. */
export { MessageHeartIcon as MessageHeart };

const MessageQuestionVariants = {
  "default": MessageQuestionIconDefault,
  "light": MessageQuestionIconLight,
  "regular": MessageQuestionIconRegular,
  "thin": MessageQuestionIconThin,
};

export const MessageQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageQuestionVariants[variant as keyof typeof MessageQuestionVariants]
      ?? MessageQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageQuestionIcon instead. */
export { MessageQuestionIcon as MessageQuestion };

const MessageSmsVariants = {
  "default": MessageSmsIconDefault,
  "light": MessageSmsIconLight,
  "regular": MessageSmsIconRegular,
  "thin": MessageSmsIconThin,
};

export const MessageSmsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageSmsVariants[variant as keyof typeof MessageSmsVariants]
      ?? MessageSmsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageSmsIcon instead. */
export { MessageSmsIcon as MessageSms };

const MessageWaveformVariants = {
  "default": MessageWaveformIconDefault,
  "light": MessageWaveformIconLight,
  "regular": MessageWaveformIconRegular,
  "thin": MessageWaveformIconThin,
};

export const MessageWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessageWaveformVariants[variant as keyof typeof MessageWaveformVariants]
      ?? MessageWaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessageWaveformIcon instead. */
export { MessageWaveformIcon as MessageWaveform };

const MessagesQuestionVariants = {
  "default": MessagesQuestionIconDefault,
  "light": MessagesQuestionIconLight,
  "regular": MessagesQuestionIconRegular,
  "thin": MessagesQuestionIconThin,
};

export const MessagesQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MessagesQuestionVariants[variant as keyof typeof MessagesQuestionVariants]
      ?? MessagesQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MessagesQuestionIcon instead. */
export { MessagesQuestionIcon as MessagesQuestion };

const MeteorVariants = {
  "default": MeteorIconDefault,
  "light": MeteorIconLight,
  "regular": MeteorIconRegular,
  "thin": MeteorIconThin,
};

export const MeteorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeteorVariants[variant as keyof typeof MeteorVariants]
      ?? MeteorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeteorIcon instead. */
export { MeteorIcon as Meteor };

const MeterVariants = {
  "default": MeterIconDefault,
  "light": MeterIconLight,
  "regular": MeterIconRegular,
  "thin": MeterIconThin,
};

export const MeterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeterVariants[variant as keyof typeof MeterVariants]
      ?? MeterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeterIcon instead. */
export { MeterIcon as Meter };

const MeterBoltVariants = {
  "default": MeterBoltIconDefault,
  "light": MeterBoltIconLight,
  "regular": MeterBoltIconRegular,
  "thin": MeterBoltIconThin,
};

export const MeterBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeterBoltVariants[variant as keyof typeof MeterBoltVariants]
      ?? MeterBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeterBoltIcon instead. */
export { MeterBoltIcon as MeterBolt };

const MeterDropletVariants = {
  "default": MeterDropletIconDefault,
  "light": MeterDropletIconLight,
  "regular": MeterDropletIconRegular,
  "thin": MeterDropletIconThin,
};

export const MeterDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeterDropletVariants[variant as keyof typeof MeterDropletVariants]
      ?? MeterDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeterDropletIcon instead. */
export { MeterDropletIcon as MeterDroplet };

const MeterFireVariants = {
  "default": MeterFireIconDefault,
  "light": MeterFireIconLight,
  "regular": MeterFireIconRegular,
  "thin": MeterFireIconThin,
};

export const MeterFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeterFireVariants[variant as keyof typeof MeterFireVariants]
      ?? MeterFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeterFireIcon instead. */
export { MeterFireIcon as MeterFire };

const MicrochipVariants = {
  "default": MicrochipIconDefault,
  "light": MicrochipIconLight,
  "regular": MicrochipIconRegular,
  "thin": MicrochipIconThin,
};

export const MicrochipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrochipVariants[variant as keyof typeof MicrochipVariants]
      ?? MicrochipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrochipIcon instead. */
export { MicrochipIcon as Microchip };

const MicrochipAiVariants = {
  "default": MicrochipAiIconDefault,
  "light": MicrochipAiIconLight,
  "regular": MicrochipAiIconRegular,
  "thin": MicrochipAiIconThin,
};

export const MicrochipAiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrochipAiVariants[variant as keyof typeof MicrochipAiVariants]
      ?? MicrochipAiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrochipAiIcon instead. */
export { MicrochipAiIcon as MicrochipAi };

const MicrophoneVariants = {
  "default": MicrophoneIconDefault,
  "light": MicrophoneIconLight,
  "regular": MicrophoneIconRegular,
  "thin": MicrophoneIconThin,
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneVariants[variant as keyof typeof MicrophoneVariants]
      ?? MicrophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneIcon instead. */
export { MicrophoneIcon as Microphone };

const MicrophoneAltVariants = {
  "default": MicrophoneAltIconDefault,
  "light": MicrophoneAltIconLight,
  "regular": MicrophoneAltIconRegular,
  "thin": MicrophoneAltIconThin,
};

export const MicrophoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneAltVariants[variant as keyof typeof MicrophoneAltVariants]
      ?? MicrophoneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneAltIcon instead. */
export { MicrophoneAltIcon as MicrophoneAlt };

const MicrophoneAltSlashVariants = {
  "default": MicrophoneAltSlashIconDefault,
  "light": MicrophoneAltSlashIconLight,
  "regular": MicrophoneAltSlashIconRegular,
  "thin": MicrophoneAltSlashIconThin,
};

export const MicrophoneAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneAltSlashVariants[variant as keyof typeof MicrophoneAltSlashVariants]
      ?? MicrophoneAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneAltSlashIcon instead. */
export { MicrophoneAltSlashIcon as MicrophoneAltSlash };

const MicrophoneCirclePlusVariants = {
  "default": MicrophoneCirclePlusIconDefault,
  "light": MicrophoneCirclePlusIconLight,
  "regular": MicrophoneCirclePlusIconRegular,
  "thin": MicrophoneCirclePlusIconThin,
};

export const MicrophoneCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneCirclePlusVariants[variant as keyof typeof MicrophoneCirclePlusVariants]
      ?? MicrophoneCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneCirclePlusIcon instead. */
export { MicrophoneCirclePlusIcon as MicrophoneCirclePlus };

const MicrophoneCircleXmarkVariants = {
  "default": MicrophoneCircleXmarkIconDefault,
  "light": MicrophoneCircleXmarkIconLight,
  "regular": MicrophoneCircleXmarkIconRegular,
  "thin": MicrophoneCircleXmarkIconThin,
};

export const MicrophoneCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneCircleXmarkVariants[variant as keyof typeof MicrophoneCircleXmarkVariants]
      ?? MicrophoneCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneCircleXmarkIcon instead. */
export { MicrophoneCircleXmarkIcon as MicrophoneCircleXmark };

const MicrophoneSignalMeterVariants = {
  "default": MicrophoneSignalMeterIconDefault,
  "light": MicrophoneSignalMeterIconLight,
  "regular": MicrophoneSignalMeterIconRegular,
  "thin": MicrophoneSignalMeterIconThin,
};

export const MicrophoneSignalMeterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSignalMeterVariants[variant as keyof typeof MicrophoneSignalMeterVariants]
      ?? MicrophoneSignalMeterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSignalMeterIcon instead. */
export { MicrophoneSignalMeterIcon as MicrophoneSignalMeter };

const MicrophoneSlashVariants = {
  "default": MicrophoneSlashIconDefault,
  "light": MicrophoneSlashIconLight,
  "regular": MicrophoneSlashIconRegular,
  "thin": MicrophoneSlashIconThin,
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSlashVariants[variant as keyof typeof MicrophoneSlashVariants]
      ?? MicrophoneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSlashIcon instead. */
export { MicrophoneSlashIcon as MicrophoneSlash };

const MicrophoneStandVariants = {
  "default": MicrophoneStandIconDefault,
  "light": MicrophoneStandIconLight,
  "regular": MicrophoneStandIconRegular,
  "thin": MicrophoneStandIconThin,
};

export const MicrophoneStandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneStandVariants[variant as keyof typeof MicrophoneStandVariants]
      ?? MicrophoneStandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneStandIcon instead. */
export { MicrophoneStandIcon as MicrophoneStand };

const MicroscopeVariants = {
  "default": MicroscopeIconDefault,
  "light": MicroscopeIconLight,
  "regular": MicroscopeIconRegular,
  "thin": MicroscopeIconThin,
};

export const MicroscopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicroscopeVariants[variant as keyof typeof MicroscopeVariants]
      ?? MicroscopeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicroscopeIcon instead. */
export { MicroscopeIcon as Microscope };

const MicrowaveVariants = {
  "default": MicrowaveIconDefault,
  "light": MicrowaveIconLight,
  "regular": MicrowaveIconRegular,
  "thin": MicrowaveIconThin,
};

export const MicrowaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrowaveVariants[variant as keyof typeof MicrowaveVariants]
      ?? MicrowaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrowaveIcon instead. */
export { MicrowaveIcon as Microwave };

const MidiVariants = {
  "default": MidiIconDefault,
  "light": MidiIconLight,
  "regular": MidiIconRegular,
  "thin": MidiIconThin,
};

export const MidiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MidiVariants[variant as keyof typeof MidiVariants]
      ?? MidiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MidiIcon instead. */
export { MidiIcon as Midi };

const MillSignVariants = {
  "default": MillSignIconDefault,
  "light": MillSignIconLight,
  "regular": MillSignIconRegular,
  "thin": MillSignIconThin,
};

export const MillSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MillSignVariants[variant as keyof typeof MillSignVariants]
      ?? MillSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MillSignIcon instead. */
export { MillSignIcon as MillSign };

const MinusVariants = {
  "light": MinusIconLight,
  "regular": MinusIconRegular,
  "thin": MinusIconThin,
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusVariants[variant as keyof typeof MinusVariants]
      ?? MinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusIcon instead. */
export { MinusIcon as Minus };

const MinusOctagonVariants = {
  "default": MinusOctagonIconDefault,
  "light": MinusOctagonIconLight,
  "regular": MinusOctagonIconRegular,
  "thin": MinusOctagonIconThin,
};

export const MinusOctagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusOctagonVariants[variant as keyof typeof MinusOctagonVariants]
      ?? MinusOctagonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusOctagonIcon instead. */
export { MinusOctagonIcon as MinusOctagon };

const MinusSquareVariants = {
  "default": MinusSquareIconDefault,
  "light": MinusSquareIconLight,
  "regular": MinusSquareIconRegular,
  "thin": MinusSquareIconThin,
};

export const MinusSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusSquareVariants[variant as keyof typeof MinusSquareVariants]
      ?? MinusSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusSquareIcon instead. */
export { MinusSquareIcon as MinusSquare };

const MistletoeVariants = {
  "default": MistletoeIconDefault,
  "light": MistletoeIconLight,
  "regular": MistletoeIconRegular,
  "thin": MistletoeIconThin,
};

export const MistletoeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MistletoeVariants[variant as keyof typeof MistletoeVariants]
      ?? MistletoeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MistletoeIcon instead. */
export { MistletoeIcon as Mistletoe };

const MittenVariants = {
  "default": MittenIconDefault,
  "light": MittenIconLight,
  "regular": MittenIconRegular,
  "thin": MittenIconThin,
};

export const MittenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MittenVariants[variant as keyof typeof MittenVariants]
      ?? MittenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MittenIcon instead. */
export { MittenIcon as Mitten };

const MobileVariants = {
  "default": MobileIconDefault,
  "light": MobileIconLight,
  "regular": MobileIconRegular,
  "thin": MobileIconThin,
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVariants[variant as keyof typeof MobileVariants]
      ?? MobileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIcon instead. */
export { MobileIcon as Mobile };

const MobileAltVariants = {
  "default": MobileAltIconDefault,
  "light": MobileAltIconLight,
  "regular": MobileAltIconRegular,
  "thin": MobileAltIconThin,
};

export const MobileAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileAltVariants[variant as keyof typeof MobileAltVariants]
      ?? MobileAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileAltIcon instead. */
export { MobileAltIcon as MobileAlt };

const MobileAndroidAltVariants = {
  "default": MobileAndroidAltIconDefault,
  "light": MobileAndroidAltIconLight,
  "regular": MobileAndroidAltIconRegular,
  "thin": MobileAndroidAltIconThin,
};

export const MobileAndroidAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileAndroidAltVariants[variant as keyof typeof MobileAndroidAltVariants]
      ?? MobileAndroidAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileAndroidAltIcon instead. */
export { MobileAndroidAltIcon as MobileAndroidAlt };

const MobileArrowDownVariants = {
  "default": MobileArrowDownIconDefault,
  "light": MobileArrowDownIconLight,
  "regular": MobileArrowDownIconRegular,
  "thin": MobileArrowDownIconThin,
};

export const MobileArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileArrowDownVariants[variant as keyof typeof MobileArrowDownVariants]
      ?? MobileArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileArrowDownIcon instead. */
export { MobileArrowDownIcon as MobileArrowDown };

const MobileButtonVariants = {
  "default": MobileButtonIconDefault,
  "light": MobileButtonIconLight,
  "regular": MobileButtonIconRegular,
  "thin": MobileButtonIconThin,
};

export const MobileButtonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileButtonVariants[variant as keyof typeof MobileButtonVariants]
      ?? MobileButtonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileButtonIcon instead. */
export { MobileButtonIcon as MobileButton };

const MobileIphoneVariants = {
  "default": MobileIphoneIconDefault,
  "light": MobileIphoneIconLight,
  "regular": MobileIphoneIconRegular,
  "thin": MobileIphoneIconThin,
};

export const MobileIphoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileIphoneVariants[variant as keyof typeof MobileIphoneVariants]
      ?? MobileIphoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIphoneIcon instead. */
export { MobileIphoneIcon as MobileIphone };

const MobileRetroVariants = {
  "default": MobileRetroIconDefault,
  "light": MobileRetroIconLight,
  "regular": MobileRetroIconRegular,
  "thin": MobileRetroIconThin,
};

export const MobileRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileRetroVariants[variant as keyof typeof MobileRetroVariants]
      ?? MobileRetroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileRetroIcon instead. */
export { MobileRetroIcon as MobileRetro };

const MobileRotateVariants = {
  "default": MobileRotateIconDefault,
  "light": MobileRotateIconLight,
  "regular": MobileRotateIconRegular,
  "thin": MobileRotateIconThin,
};

export const MobileRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileRotateVariants[variant as keyof typeof MobileRotateVariants]
      ?? MobileRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileRotateIcon instead. */
export { MobileRotateIcon as MobileRotate };

const MobileRotateReverseVariants = {
  "default": MobileRotateReverseIconDefault,
  "light": MobileRotateReverseIconLight,
  "regular": MobileRotateReverseIconRegular,
  "thin": MobileRotateReverseIconThin,
};

export const MobileRotateReverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileRotateReverseVariants[variant as keyof typeof MobileRotateReverseVariants]
      ?? MobileRotateReverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileRotateReverseIcon instead. */
export { MobileRotateReverseIcon as MobileRotateReverse };

const MobileSignalVariants = {
  "default": MobileSignalIconDefault,
  "light": MobileSignalIconLight,
  "regular": MobileSignalIconRegular,
  "thin": MobileSignalIconThin,
};

export const MobileSignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileSignalVariants[variant as keyof typeof MobileSignalVariants]
      ?? MobileSignalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileSignalIcon instead. */
export { MobileSignalIcon as MobileSignal };

const MobileSignalOutVariants = {
  "default": MobileSignalOutIconDefault,
  "light": MobileSignalOutIconLight,
  "regular": MobileSignalOutIconRegular,
  "thin": MobileSignalOutIconThin,
};

export const MobileSignalOutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileSignalOutVariants[variant as keyof typeof MobileSignalOutVariants]
      ?? MobileSignalOutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileSignalOutIcon instead. */
export { MobileSignalOutIcon as MobileSignalOut };

const MobileSlashVariants = {
  "default": MobileSlashIconDefault,
  "light": MobileSlashIconLight,
  "regular": MobileSlashIconRegular,
  "thin": MobileSlashIconThin,
};

export const MobileSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileSlashVariants[variant as keyof typeof MobileSlashVariants]
      ?? MobileSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileSlashIcon instead. */
export { MobileSlashIcon as MobileSlash };

const MobileVibrateVariants = {
  "default": MobileVibrateIconDefault,
  "light": MobileVibrateIconLight,
  "regular": MobileVibrateIconRegular,
  "thin": MobileVibrateIconThin,
};

export const MobileVibrateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVibrateVariants[variant as keyof typeof MobileVibrateVariants]
      ?? MobileVibrateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileVibrateIcon instead. */
export { MobileVibrateIcon as MobileVibrate };

const MobileVibrateSlashVariants = {
  "default": MobileVibrateSlashIconDefault,
  "light": MobileVibrateSlashIconLight,
  "regular": MobileVibrateSlashIconRegular,
  "thin": MobileVibrateSlashIconThin,
};

export const MobileVibrateSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVibrateSlashVariants[variant as keyof typeof MobileVibrateSlashVariants]
      ?? MobileVibrateSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileVibrateSlashIcon instead. */
export { MobileVibrateSlashIcon as MobileVibrateSlash };

const MoneyBillVariants = {
  "default": MoneyBillIconDefault,
  "light": MoneyBillIconLight,
  "regular": MoneyBillIconRegular,
  "thin": MoneyBillIconThin,
};

export const MoneyBillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillVariants[variant as keyof typeof MoneyBillVariants]
      ?? MoneyBillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillIcon instead. */
export { MoneyBillIcon as MoneyBill };

const MoneyBill1Variants = {
  "default": MoneyBill1IconDefault,
  "light": MoneyBill1IconLight,
  "regular": MoneyBill1IconRegular,
  "thin": MoneyBill1IconThin,
};

export const MoneyBill1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBill1Variants[variant as keyof typeof MoneyBill1Variants]
      ?? MoneyBill1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBill1Icon instead. */
export { MoneyBill1Icon as MoneyBill1 };

const MoneyBill1WaveVariants = {
  "default": MoneyBill1WaveIconDefault,
  "light": MoneyBill1WaveIconLight,
  "regular": MoneyBill1WaveIconRegular,
  "thin": MoneyBill1WaveIconThin,
};

export const MoneyBill1WaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBill1WaveVariants[variant as keyof typeof MoneyBill1WaveVariants]
      ?? MoneyBill1WaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBill1WaveIcon instead. */
export { MoneyBill1WaveIcon as MoneyBill1Wave };

const MoneyBillSimpleVariants = {
  "default": MoneyBillSimpleIconDefault,
  "light": MoneyBillSimpleIconLight,
  "regular": MoneyBillSimpleIconRegular,
  "thin": MoneyBillSimpleIconThin,
};

export const MoneyBillSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillSimpleVariants[variant as keyof typeof MoneyBillSimpleVariants]
      ?? MoneyBillSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillSimpleIcon instead. */
export { MoneyBillSimpleIcon as MoneyBillSimple };

const MoneyBillSimpleWaveVariants = {
  "default": MoneyBillSimpleWaveIconDefault,
  "light": MoneyBillSimpleWaveIconLight,
  "regular": MoneyBillSimpleWaveIconRegular,
  "thin": MoneyBillSimpleWaveIconThin,
};

export const MoneyBillSimpleWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillSimpleWaveVariants[variant as keyof typeof MoneyBillSimpleWaveVariants]
      ?? MoneyBillSimpleWaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillSimpleWaveIcon instead. */
export { MoneyBillSimpleWaveIcon as MoneyBillSimpleWave };

const MoneyBillTransferVariants = {
  "default": MoneyBillTransferIconDefault,
  "light": MoneyBillTransferIconLight,
  "regular": MoneyBillTransferIconRegular,
  "thin": MoneyBillTransferIconThin,
};

export const MoneyBillTransferIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillTransferVariants[variant as keyof typeof MoneyBillTransferVariants]
      ?? MoneyBillTransferVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillTransferIcon instead. */
export { MoneyBillTransferIcon as MoneyBillTransfer };

const MoneyBillTrendUpVariants = {
  "default": MoneyBillTrendUpIconDefault,
  "light": MoneyBillTrendUpIconLight,
  "regular": MoneyBillTrendUpIconRegular,
  "thin": MoneyBillTrendUpIconThin,
};

export const MoneyBillTrendUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillTrendUpVariants[variant as keyof typeof MoneyBillTrendUpVariants]
      ?? MoneyBillTrendUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillTrendUpIcon instead. */
export { MoneyBillTrendUpIcon as MoneyBillTrendUp };

const MoneyBillWaveVariants = {
  "default": MoneyBillWaveIconDefault,
  "light": MoneyBillWaveIconLight,
  "regular": MoneyBillWaveIconRegular,
  "thin": MoneyBillWaveIconThin,
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWaveVariants[variant as keyof typeof MoneyBillWaveVariants]
      ?? MoneyBillWaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWaveIcon instead. */
export { MoneyBillWaveIcon as MoneyBillWave };

const MoneyBillWheatVariants = {
  "default": MoneyBillWheatIconDefault,
  "light": MoneyBillWheatIconLight,
  "regular": MoneyBillWheatIconRegular,
  "thin": MoneyBillWheatIconThin,
};

export const MoneyBillWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWheatVariants[variant as keyof typeof MoneyBillWheatVariants]
      ?? MoneyBillWheatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWheatIcon instead. */
export { MoneyBillWheatIcon as MoneyBillWheat };

const MoneyBillsVariants = {
  "default": MoneyBillsIconDefault,
  "light": MoneyBillsIconLight,
  "regular": MoneyBillsIconRegular,
  "thin": MoneyBillsIconThin,
};

export const MoneyBillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillsVariants[variant as keyof typeof MoneyBillsVariants]
      ?? MoneyBillsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillsIcon instead. */
export { MoneyBillsIcon as MoneyBills };

const MoneyBillsAltVariants = {
  "default": MoneyBillsAltIconDefault,
  "light": MoneyBillsAltIconLight,
  "regular": MoneyBillsAltIconRegular,
  "thin": MoneyBillsAltIconThin,
};

export const MoneyBillsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillsAltVariants[variant as keyof typeof MoneyBillsAltVariants]
      ?? MoneyBillsAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillsAltIcon instead. */
export { MoneyBillsAltIcon as MoneyBillsAlt };

const MoneyCheckVariants = {
  "default": MoneyCheckIconDefault,
  "light": MoneyCheckIconLight,
  "regular": MoneyCheckIconRegular,
  "thin": MoneyCheckIconThin,
};

export const MoneyCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyCheckVariants[variant as keyof typeof MoneyCheckVariants]
      ?? MoneyCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyCheckIcon instead. */
export { MoneyCheckIcon as MoneyCheck };

const MoneyCheckAltVariants = {
  "default": MoneyCheckAltIconDefault,
  "light": MoneyCheckAltIconLight,
  "regular": MoneyCheckAltIconRegular,
  "thin": MoneyCheckAltIconThin,
};

export const MoneyCheckAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyCheckAltVariants[variant as keyof typeof MoneyCheckAltVariants]
      ?? MoneyCheckAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyCheckAltIcon instead. */
export { MoneyCheckAltIcon as MoneyCheckAlt };

const MoneyCheckDollarPenVariants = {
  "default": MoneyCheckDollarPenIconDefault,
  "light": MoneyCheckDollarPenIconLight,
  "regular": MoneyCheckDollarPenIconRegular,
  "thin": MoneyCheckDollarPenIconThin,
};

export const MoneyCheckDollarPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyCheckDollarPenVariants[variant as keyof typeof MoneyCheckDollarPenVariants]
      ?? MoneyCheckDollarPenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyCheckDollarPenIcon instead. */
export { MoneyCheckDollarPenIcon as MoneyCheckDollarPen };

const MoneyCheckEditVariants = {
  "default": MoneyCheckEditIconDefault,
  "light": MoneyCheckEditIconLight,
  "regular": MoneyCheckEditIconRegular,
  "thin": MoneyCheckEditIconThin,
};

export const MoneyCheckEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyCheckEditVariants[variant as keyof typeof MoneyCheckEditVariants]
      ?? MoneyCheckEditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyCheckEditIcon instead. */
export { MoneyCheckEditIcon as MoneyCheckEdit };

const MoneyFromBracketVariants = {
  "default": MoneyFromBracketIconDefault,
  "light": MoneyFromBracketIconLight,
  "regular": MoneyFromBracketIconRegular,
  "thin": MoneyFromBracketIconThin,
};

export const MoneyFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyFromBracketVariants[variant as keyof typeof MoneyFromBracketVariants]
      ?? MoneyFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyFromBracketIcon instead. */
export { MoneyFromBracketIcon as MoneyFromBracket };

const MoneySimpleFromBracketVariants = {
  "default": MoneySimpleFromBracketIconDefault,
  "light": MoneySimpleFromBracketIconLight,
  "regular": MoneySimpleFromBracketIconRegular,
  "thin": MoneySimpleFromBracketIconThin,
};

export const MoneySimpleFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneySimpleFromBracketVariants[variant as keyof typeof MoneySimpleFromBracketVariants]
      ?? MoneySimpleFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneySimpleFromBracketIcon instead. */
export { MoneySimpleFromBracketIcon as MoneySimpleFromBracket };

const MonitorHeartRateVariants = {
  "default": MonitorHeartRateIconDefault,
  "light": MonitorHeartRateIconLight,
  "regular": MonitorHeartRateIconRegular,
  "thin": MonitorHeartRateIconThin,
};

export const MonitorHeartRateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MonitorHeartRateVariants[variant as keyof typeof MonitorHeartRateVariants]
      ?? MonitorHeartRateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MonitorHeartRateIcon instead. */
export { MonitorHeartRateIcon as MonitorHeartRate };

const MonkeyVariants = {
  "default": MonkeyIconDefault,
  "light": MonkeyIconLight,
  "regular": MonkeyIconRegular,
  "thin": MonkeyIconThin,
};

export const MonkeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MonkeyVariants[variant as keyof typeof MonkeyVariants]
      ?? MonkeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MonkeyIcon instead. */
export { MonkeyIcon as Monkey };

const MonumentVariants = {
  "default": MonumentIconDefault,
  "light": MonumentIconLight,
  "regular": MonumentIconRegular,
  "thin": MonumentIconThin,
};

export const MonumentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MonumentVariants[variant as keyof typeof MonumentVariants]
      ?? MonumentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MonumentIcon instead. */
export { MonumentIcon as Monument };

const MoonVariants = {
  "light": MoonIconLight,
  "regular": MoonIconRegular,
  "thin": MoonIconThin,
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonVariants[variant as keyof typeof MoonVariants]
      ?? MoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonIcon instead. */
export { MoonIcon as Moon };

const MoonCloudVariants = {
  "default": MoonCloudIconDefault,
  "light": MoonCloudIconLight,
  "regular": MoonCloudIconRegular,
  "thin": MoonCloudIconThin,
};

export const MoonCloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonCloudVariants[variant as keyof typeof MoonCloudVariants]
      ?? MoonCloudVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonCloudIcon instead. */
export { MoonCloudIcon as MoonCloud };

const MoonFirstQuarterVariants = {
  "default": MoonFirstQuarterIconDefault,
  "light": MoonFirstQuarterIconLight,
  "regular": MoonFirstQuarterIconRegular,
  "thin": MoonFirstQuarterIconThin,
};

export const MoonFirstQuarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonFirstQuarterVariants[variant as keyof typeof MoonFirstQuarterVariants]
      ?? MoonFirstQuarterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonFirstQuarterIcon instead. */
export { MoonFirstQuarterIcon as MoonFirstQuarter };

const MoonFirstQuarterInverseVariants = {
  "default": MoonFirstQuarterInverseIconDefault,
  "light": MoonFirstQuarterInverseIconLight,
  "regular": MoonFirstQuarterInverseIconRegular,
  "thin": MoonFirstQuarterInverseIconThin,
};

export const MoonFirstQuarterInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonFirstQuarterInverseVariants[variant as keyof typeof MoonFirstQuarterInverseVariants]
      ?? MoonFirstQuarterInverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonFirstQuarterInverseIcon instead. */
export { MoonFirstQuarterInverseIcon as MoonFirstQuarterInverse };

const MoonFullVariants = {
  "default": MoonFullIconDefault,
  "light": MoonFullIconLight,
  "regular": MoonFullIconRegular,
  "thin": MoonFullIconThin,
};

export const MoonFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonFullVariants[variant as keyof typeof MoonFullVariants]
      ?? MoonFullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonFullIcon instead. */
export { MoonFullIcon as MoonFull };

const MoonFullInverseVariants = {
  "default": MoonFullInverseIconDefault,
  "light": MoonFullInverseIconLight,
  "regular": MoonFullInverseIconRegular,
  "thin": MoonFullInverseIconThin,
};

export const MoonFullInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonFullInverseVariants[variant as keyof typeof MoonFullInverseVariants]
      ?? MoonFullInverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonFullInverseIcon instead. */
export { MoonFullInverseIcon as MoonFullInverse };

const MoonStarVariants = {
  "default": MoonStarIconDefault,
  "light": MoonStarIconLight,
  "regular": MoonStarIconRegular,
  "thin": MoonStarIconThin,
};

export const MoonStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonStarVariants[variant as keyof typeof MoonStarVariants]
      ?? MoonStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonStarIcon instead. */
export { MoonStarIcon as MoonStar };

const MoonStarsVariants = {
  "default": MoonStarsIconDefault,
  "light": MoonStarsIconLight,
  "regular": MoonStarsIconRegular,
  "thin": MoonStarsIconThin,
};

export const MoonStarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonStarsVariants[variant as keyof typeof MoonStarsVariants]
      ?? MoonStarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonStarsIcon instead. */
export { MoonStarsIcon as MoonStars };

const MoonWaningCrescentVariants = {
  "default": MoonWaningCrescentIconDefault,
  "light": MoonWaningCrescentIconLight,
  "regular": MoonWaningCrescentIconRegular,
  "thin": MoonWaningCrescentIconThin,
};

export const MoonWaningCrescentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonWaningCrescentVariants[variant as keyof typeof MoonWaningCrescentVariants]
      ?? MoonWaningCrescentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonWaningCrescentIcon instead. */
export { MoonWaningCrescentIcon as MoonWaningCrescent };

const MoonWaningCrescentInverseVariants = {
  "default": MoonWaningCrescentInverseIconDefault,
  "light": MoonWaningCrescentInverseIconLight,
  "regular": MoonWaningCrescentInverseIconRegular,
  "thin": MoonWaningCrescentInverseIconThin,
};

export const MoonWaningCrescentInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonWaningCrescentInverseVariants[variant as keyof typeof MoonWaningCrescentInverseVariants]
      ?? MoonWaningCrescentInverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonWaningCrescentInverseIcon instead. */
export { MoonWaningCrescentInverseIcon as MoonWaningCrescentInverse };

const MoonWaningGibbousVariants = {
  "default": MoonWaningGibbousIconDefault,
  "light": MoonWaningGibbousIconLight,
  "regular": MoonWaningGibbousIconRegular,
  "thin": MoonWaningGibbousIconThin,
};

export const MoonWaningGibbousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonWaningGibbousVariants[variant as keyof typeof MoonWaningGibbousVariants]
      ?? MoonWaningGibbousVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonWaningGibbousIcon instead. */
export { MoonWaningGibbousIcon as MoonWaningGibbous };

const MoonWaningGibbousInverseVariants = {
  "default": MoonWaningGibbousInverseIconDefault,
  "light": MoonWaningGibbousInverseIconLight,
  "regular": MoonWaningGibbousInverseIconRegular,
  "thin": MoonWaningGibbousInverseIconThin,
};

export const MoonWaningGibbousInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonWaningGibbousInverseVariants[variant as keyof typeof MoonWaningGibbousInverseVariants]
      ?? MoonWaningGibbousInverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonWaningGibbousInverseIcon instead. */
export { MoonWaningGibbousInverseIcon as MoonWaningGibbousInverse };

const MopedVariants = {
  "default": MopedIconDefault,
  "light": MopedIconLight,
  "regular": MopedIconRegular,
  "thin": MopedIconThin,
};

export const MopedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MopedVariants[variant as keyof typeof MopedVariants]
      ?? MopedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MopedIcon instead. */
export { MopedIcon as Moped };

const MortarPestleVariants = {
  "default": MortarPestleIconDefault,
  "light": MortarPestleIconLight,
  "regular": MortarPestleIconRegular,
  "thin": MortarPestleIconThin,
};

export const MortarPestleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MortarPestleVariants[variant as keyof typeof MortarPestleVariants]
      ?? MortarPestleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MortarPestleIcon instead. */
export { MortarPestleIcon as MortarPestle };

const MosqueVariants = {
  "default": MosqueIconDefault,
  "light": MosqueIconLight,
  "regular": MosqueIconRegular,
  "thin": MosqueIconThin,
};

export const MosqueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MosqueVariants[variant as keyof typeof MosqueVariants]
      ?? MosqueVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MosqueIcon instead. */
export { MosqueIcon as Mosque };

const MosquitoVariants = {
  "default": MosquitoIconDefault,
  "light": MosquitoIconLight,
  "regular": MosquitoIconRegular,
  "thin": MosquitoIconThin,
};

export const MosquitoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MosquitoVariants[variant as keyof typeof MosquitoVariants]
      ?? MosquitoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MosquitoIcon instead. */
export { MosquitoIcon as Mosquito };

const MosquitoNetVariants = {
  "default": MosquitoNetIconDefault,
  "light": MosquitoNetIconLight,
  "regular": MosquitoNetIconRegular,
  "thin": MosquitoNetIconThin,
};

export const MosquitoNetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MosquitoNetVariants[variant as keyof typeof MosquitoNetVariants]
      ?? MosquitoNetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MosquitoNetIcon instead. */
export { MosquitoNetIcon as MosquitoNet };

const MotorcycleVariants = {
  "default": MotorcycleIconDefault,
  "light": MotorcycleIconLight,
  "regular": MotorcycleIconRegular,
  "thin": MotorcycleIconThin,
};

export const MotorcycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MotorcycleVariants[variant as keyof typeof MotorcycleVariants]
      ?? MotorcycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MotorcycleIcon instead. */
export { MotorcycleIcon as Motorcycle };

const MoundVariants = {
  "light": MoundIconLight,
  "regular": MoundIconRegular,
  "thin": MoundIconThin,
};

export const MoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoundVariants[variant as keyof typeof MoundVariants]
      ?? MoundVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoundIcon instead. */
export { MoundIcon as Mound };

const MountainVariants = {
  "default": MountainIconDefault,
  "light": MountainIconLight,
  "regular": MountainIconRegular,
  "thin": MountainIconThin,
};

export const MountainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MountainVariants[variant as keyof typeof MountainVariants]
      ?? MountainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MountainIcon instead. */
export { MountainIcon as Mountain };

const MountainCityVariants = {
  "default": MountainCityIconDefault,
  "light": MountainCityIconLight,
  "regular": MountainCityIconRegular,
  "thin": MountainCityIconThin,
};

export const MountainCityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MountainCityVariants[variant as keyof typeof MountainCityVariants]
      ?? MountainCityVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MountainCityIcon instead. */
export { MountainCityIcon as MountainCity };

const MountainSunVariants = {
  "default": MountainSunIconDefault,
  "light": MountainSunIconLight,
  "regular": MountainSunIconRegular,
  "thin": MountainSunIconThin,
};

export const MountainSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MountainSunVariants[variant as keyof typeof MountainSunVariants]
      ?? MountainSunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MountainSunIcon instead. */
export { MountainSunIcon as MountainSun };

const MountainsVariants = {
  "default": MountainsIconDefault,
  "light": MountainsIconLight,
  "regular": MountainsIconRegular,
  "thin": MountainsIconThin,
};

export const MountainsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MountainsVariants[variant as keyof typeof MountainsVariants]
      ?? MountainsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MountainsIcon instead. */
export { MountainsIcon as Mountains };

const MouseFieldVariants = {
  "default": MouseFieldIconDefault,
  "light": MouseFieldIconLight,
  "regular": MouseFieldIconRegular,
  "thin": MouseFieldIconThin,
};

export const MouseFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MouseFieldVariants[variant as keyof typeof MouseFieldVariants]
      ?? MouseFieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MouseFieldIcon instead. */
export { MouseFieldIcon as MouseField };

const Mp3PlayerVariants = {
  "default": Mp3PlayerIconDefault,
  "light": Mp3PlayerIconLight,
  "regular": Mp3PlayerIconRegular,
  "thin": Mp3PlayerIconThin,
};

export const Mp3PlayerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Mp3PlayerVariants[variant as keyof typeof Mp3PlayerVariants]
      ?? Mp3PlayerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Mp3PlayerIcon instead. */
export { Mp3PlayerIcon as Mp3Player };

const MugVariants = {
  "default": MugIconDefault,
  "light": MugIconLight,
  "regular": MugIconRegular,
  "thin": MugIconThin,
};

export const MugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugVariants[variant as keyof typeof MugVariants]
      ?? MugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugIcon instead. */
export { MugIcon as Mug };

const MugHotVariants = {
  "default": MugHotIconDefault,
  "light": MugHotIconLight,
  "regular": MugHotIconRegular,
  "thin": MugHotIconThin,
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugHotVariants[variant as keyof typeof MugHotVariants]
      ?? MugHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugHotIcon instead. */
export { MugHotIcon as MugHot };

const MugMarshmallowsVariants = {
  "default": MugMarshmallowsIconDefault,
  "light": MugMarshmallowsIconLight,
  "regular": MugMarshmallowsIconRegular,
  "thin": MugMarshmallowsIconThin,
};

export const MugMarshmallowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugMarshmallowsVariants[variant as keyof typeof MugMarshmallowsVariants]
      ?? MugMarshmallowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugMarshmallowsIcon instead. */
export { MugMarshmallowsIcon as MugMarshmallows };

const MugTeaVariants = {
  "default": MugTeaIconDefault,
  "light": MugTeaIconLight,
  "regular": MugTeaIconRegular,
  "thin": MugTeaIconThin,
};

export const MugTeaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugTeaVariants[variant as keyof typeof MugTeaVariants]
      ?? MugTeaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugTeaIcon instead. */
export { MugTeaIcon as MugTea };

const MugTeaSaucerVariants = {
  "default": MugTeaSaucerIconDefault,
  "light": MugTeaSaucerIconLight,
  "regular": MugTeaSaucerIconRegular,
  "thin": MugTeaSaucerIconThin,
};

export const MugTeaSaucerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugTeaSaucerVariants[variant as keyof typeof MugTeaSaucerVariants]
      ?? MugTeaSaucerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugTeaSaucerIcon instead. */
export { MugTeaSaucerIcon as MugTeaSaucer };

const MushroomVariants = {
  "default": MushroomIconDefault,
  "light": MushroomIconLight,
  "regular": MushroomIconRegular,
  "thin": MushroomIconThin,
};

export const MushroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MushroomVariants[variant as keyof typeof MushroomVariants]
      ?? MushroomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MushroomIcon instead. */
export { MushroomIcon as Mushroom };

const MusicVariants = {
  "default": MusicIconDefault,
  "light": MusicIconLight,
  "regular": MusicIconRegular,
  "thin": MusicIconThin,
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicVariants[variant as keyof typeof MusicVariants]
      ?? MusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicIcon instead. */
export { MusicIcon as Music };

const MusicAltVariants = {
  "default": MusicAltIconDefault,
  "light": MusicAltIconLight,
  "regular": MusicAltIconRegular,
  "thin": MusicAltIconThin,
};

export const MusicAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicAltVariants[variant as keyof typeof MusicAltVariants]
      ?? MusicAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicAltIcon instead. */
export { MusicAltIcon as MusicAlt };

const MusicAltSlashVariants = {
  "default": MusicAltSlashIconDefault,
  "light": MusicAltSlashIconLight,
  "regular": MusicAltSlashIconRegular,
  "thin": MusicAltSlashIconThin,
};

export const MusicAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicAltSlashVariants[variant as keyof typeof MusicAltSlashVariants]
      ?? MusicAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicAltSlashIcon instead. */
export { MusicAltSlashIcon as MusicAltSlash };

const MusicMagnifyingGlassVariants = {
  "default": MusicMagnifyingGlassIconDefault,
  "light": MusicMagnifyingGlassIconLight,
  "regular": MusicMagnifyingGlassIconRegular,
  "thin": MusicMagnifyingGlassIconThin,
};

export const MusicMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicMagnifyingGlassVariants[variant as keyof typeof MusicMagnifyingGlassVariants]
      ?? MusicMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicMagnifyingGlassIcon instead. */
export { MusicMagnifyingGlassIcon as MusicMagnifyingGlass };

const MusicSlashVariants = {
  "default": MusicSlashIconDefault,
  "light": MusicSlashIconLight,
  "regular": MusicSlashIconRegular,
  "thin": MusicSlashIconThin,
};

export const MusicSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicSlashVariants[variant as keyof typeof MusicSlashVariants]
      ?? MusicSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicSlashIcon instead. */
export { MusicSlashIcon as MusicSlash };

const MustacheVariants = {
  "default": MustacheIconDefault,
  "light": MustacheIconLight,
  "regular": MustacheIconRegular,
  "thin": MustacheIconThin,
};

export const MustacheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MustacheVariants[variant as keyof typeof MustacheVariants]
      ?? MustacheVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MustacheIcon instead. */
export { MustacheIcon as Mustache };
