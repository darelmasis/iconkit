import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MIconLight,
  MIconRegular,
  MIconSolid,
  MIconThin,
  MaceIconLight,
  MaceIconRegular,
  MaceIconSolid,
  MaceIconThin,
  MagicIconLight,
  MagicIconRegular,
  MagicIconSolid,
  MagicIconThin,
  MagicWandSparklesIconLight,
  MagicWandSparklesIconRegular,
  MagicWandSparklesIconSolid,
  MagicWandSparklesIconThin,
  MagnetIconLight,
  MagnetIconRegular,
  MagnetIconSolid,
  MagnetIconThin,
  MagnifyingGlassIconLight,
  MagnifyingGlassIconRegular,
  MagnifyingGlassIconSolid,
  MagnifyingGlassIconThin,
  MagnifyingGlassArrowRightIconLight,
  MagnifyingGlassArrowRightIconRegular,
  MagnifyingGlassArrowRightIconSolid,
  MagnifyingGlassArrowRightIconThin,
  MagnifyingGlassArrowsRotateIconLight,
  MagnifyingGlassArrowsRotateIconRegular,
  MagnifyingGlassArrowsRotateIconSolid,
  MagnifyingGlassArrowsRotateIconThin,
  MagnifyingGlassChartIconLight,
  MagnifyingGlassChartIconRegular,
  MagnifyingGlassChartIconSolid,
  MagnifyingGlassChartIconThin,
  MagnifyingGlassDollarIconLight,
  MagnifyingGlassDollarIconRegular,
  MagnifyingGlassDollarIconSolid,
  MagnifyingGlassDollarIconThin,
  MagnifyingGlassLocationIconLight,
  MagnifyingGlassLocationIconRegular,
  MagnifyingGlassLocationIconSolid,
  MagnifyingGlassLocationIconThin,
  MagnifyingGlassMinusIconLight,
  MagnifyingGlassMinusIconRegular,
  MagnifyingGlassMinusIconSolid,
  MagnifyingGlassMinusIconThin,
  MagnifyingGlassMusicIconLight,
  MagnifyingGlassMusicIconRegular,
  MagnifyingGlassMusicIconSolid,
  MagnifyingGlassMusicIconThin,
  MagnifyingGlassPlayIconLight,
  MagnifyingGlassPlayIconRegular,
  MagnifyingGlassPlayIconSolid,
  MagnifyingGlassPlayIconThin,
  MagnifyingGlassPlusIconLight,
  MagnifyingGlassPlusIconRegular,
  MagnifyingGlassPlusIconSolid,
  MagnifyingGlassPlusIconThin,
  MagnifyingGlassWaveformIconLight,
  MagnifyingGlassWaveformIconRegular,
  MagnifyingGlassWaveformIconSolid,
  MagnifyingGlassWaveformIconThin,
  MailForwardIconLight,
  MailForwardIconRegular,
  MailForwardIconSolid,
  MailForwardIconThin,
  MailReplyIconLight,
  MailReplyIconRegular,
  MailReplyIconSolid,
  MailReplyIconThin,
  MailReplyAllIconLight,
  MailReplyAllIconRegular,
  MailReplyAllIconSolid,
  MailReplyAllIconThin,
  MailboxIconLight,
  MailboxIconRegular,
  MailboxIconSolid,
  MailboxIconThin,
  MailboxFlagUpIconLight,
  MailboxFlagUpIconRegular,
  MailboxFlagUpIconSolid,
  MailboxFlagUpIconThin,
  MailboxOpenEmptyIconLight,
  MailboxOpenEmptyIconRegular,
  MailboxOpenEmptyIconSolid,
  MailboxOpenEmptyIconThin,
  MailboxOpenLetterIconLight,
  MailboxOpenLetterIconRegular,
  MailboxOpenLetterIconSolid,
  MailboxOpenLetterIconThin,
  MakiRollIconLight,
  MakiRollIconRegular,
  MakiRollIconSolid,
  MakiRollIconThin,
  MalaysianRinggitSignIconLight,
  MalaysianRinggitSignIconRegular,
  MalaysianRinggitSignIconSolid,
  MalaysianRinggitSignIconThin,
  MaleIconLight,
  MaleIconRegular,
  MaleIconSolid,
  MaleIconThin,
  ManatSignIconLight,
  ManatSignIconRegular,
  ManatSignIconSolid,
  ManatSignIconThin,
  MandolinIconLight,
  MandolinIconRegular,
  MandolinIconSolid,
  MandolinIconThin,
  MangoIconLight,
  MangoIconRegular,
  MangoIconSolid,
  MangoIconThin,
  ManholeIconLight,
  ManholeIconRegular,
  ManholeIconSolid,
  ManholeIconThin,
  MapIconLight,
  MapIconRegular,
  MapIconSolid,
  MapIconThin,
  MapLocationIconLight,
  MapLocationIconRegular,
  MapLocationIconSolid,
  MapLocationIconThin,
  MapLocationDotIconLight,
  MapLocationDotIconRegular,
  MapLocationDotIconSolid,
  MapLocationDotIconThin,
  MapPinIconLight,
  MapPinIconRegular,
  MapPinIconSolid,
  MapPinIconThin,
  MapSignsIconLight,
  MapSignsIconRegular,
  MapSignsIconSolid,
  MapSignsIconThin,
  MarkerIconLight,
  MarkerIconRegular,
  MarkerIconSolid,
  MarkerIconThin,
  MarsIconLight,
  MarsIconRegular,
  MarsIconSolid,
  MarsIconThin,
  MarsAndVenusIconLight,
  MarsAndVenusIconRegular,
  MarsAndVenusIconSolid,
  MarsAndVenusIconThin,
  MarsAndVenusBurstIconLight,
  MarsAndVenusBurstIconRegular,
  MarsAndVenusBurstIconSolid,
  MarsAndVenusBurstIconThin,
  MarsDoubleIconLight,
  MarsDoubleIconRegular,
  MarsDoubleIconSolid,
  MarsDoubleIconThin,
  MarsStrokeIconLight,
  MarsStrokeIconRegular,
  MarsStrokeIconSolid,
  MarsStrokeIconThin,
  MarsStrokeHIconLight,
  MarsStrokeHIconRegular,
  MarsStrokeHIconSolid,
  MarsStrokeHIconThin,
  MarsStrokeUpIconLight,
  MarsStrokeUpIconRegular,
  MarsStrokeUpIconSolid,
  MarsStrokeUpIconThin,
  MaskIconLight,
  MaskIconRegular,
  MaskIconSolid,
  MaskIconThin,
  MaskFaceIconLight,
  MaskFaceIconRegular,
  MaskFaceIconSolid,
  MaskFaceIconThin,
  MaskSnorkelIconLight,
  MaskSnorkelIconRegular,
  MaskSnorkelIconSolid,
  MaskSnorkelIconThin,
  MaskVentilatorIconLight,
  MaskVentilatorIconRegular,
  MaskVentilatorIconSolid,
  MaskVentilatorIconThin,
  MasksTheaterIconLight,
  MasksTheaterIconRegular,
  MasksTheaterIconSolid,
  MasksTheaterIconThin,
  MattressPillowIconLight,
  MattressPillowIconRegular,
  MattressPillowIconSolid,
  MattressPillowIconThin,
  MeatIconLight,
  MeatIconRegular,
  MeatIconSolid,
  MeatIconThin,
  MedalIconLight,
  MedalIconRegular,
  MedalIconSolid,
  MedalIconThin,
  MedkitIconLight,
  MedkitIconRegular,
  MedkitIconSolid,
  MedkitIconThin,
  MeerkatIconLight,
  MeerkatIconRegular,
  MeerkatIconSolid,
  MeerkatIconThin,
  MegaphoneIconLight,
  MegaphoneIconRegular,
  MegaphoneIconSolid,
  MegaphoneIconThin,
  MelonIconLight,
  MelonIconRegular,
  MelonIconSolid,
  MelonIconThin,
  MelonSliceIconLight,
  MelonSliceIconRegular,
  MelonSliceIconSolid,
  MelonSliceIconThin,
  MemoIconLight,
  MemoIconRegular,
  MemoIconSolid,
  MemoIconThin,
  MemoCircleCheckIconLight,
  MemoCircleCheckIconRegular,
  MemoCircleCheckIconSolid,
  MemoCircleCheckIconThin,
  MemoCircleInfoIconLight,
  MemoCircleInfoIconRegular,
  MemoCircleInfoIconSolid,
  MemoCircleInfoIconThin,
  MemoPadIconLight,
  MemoPadIconRegular,
  MemoPadIconSolid,
  MemoPadIconThin,
  MemoryIconLight,
  MemoryIconRegular,
  MemoryIconSolid,
  MemoryIconThin,
  MenorahIconLight,
  MenorahIconRegular,
  MenorahIconSolid,
  MenorahIconThin,
  MercuryIconLight,
  MercuryIconRegular,
  MercuryIconSolid,
  MercuryIconThin,
  MergeIconLight,
  MergeIconRegular,
  MergeIconSolid,
  MergeIconThin,
  MessageArrowUpRightIconLight,
  MessageArrowUpRightIconRegular,
  MessageArrowUpRightIconSolid,
  MessageArrowUpRightIconThin,
  MessageBotIconLight,
  MessageBotIconRegular,
  MessageBotIconSolid,
  MessageBotIconThin,
  MessageCodeIconLight,
  MessageCodeIconRegular,
  MessageCodeIconSolid,
  MessageCodeIconThin,
  MessageDotIconLight,
  MessageDotIconRegular,
  MessageDotIconSolid,
  MessageDotIconThin,
  MessageHeartIconLight,
  MessageHeartIconRegular,
  MessageHeartIconSolid,
  MessageHeartIconThin,
  MessageQuestionIconLight,
  MessageQuestionIconRegular,
  MessageQuestionIconSolid,
  MessageQuestionIconThin,
  MessageSmsIconLight,
  MessageSmsIconRegular,
  MessageSmsIconSolid,
  MessageSmsIconThin,
  MessageWaveformIconLight,
  MessageWaveformIconRegular,
  MessageWaveformIconSolid,
  MessageWaveformIconThin,
  MessagesQuestionIconLight,
  MessagesQuestionIconRegular,
  MessagesQuestionIconSolid,
  MessagesQuestionIconThin,
  MeteorIconLight,
  MeteorIconRegular,
  MeteorIconSolid,
  MeteorIconThin,
  MeterIconLight,
  MeterIconRegular,
  MeterIconSolid,
  MeterIconThin,
  MeterBoltIconLight,
  MeterBoltIconRegular,
  MeterBoltIconSolid,
  MeterBoltIconThin,
  MeterDropletIconLight,
  MeterDropletIconRegular,
  MeterDropletIconSolid,
  MeterDropletIconThin,
  MeterFireIconLight,
  MeterFireIconRegular,
  MeterFireIconSolid,
  MeterFireIconThin,
  MicrochipIconLight,
  MicrochipIconRegular,
  MicrochipIconSolid,
  MicrochipIconThin,
  MicrochipAiIconLight,
  MicrochipAiIconRegular,
  MicrochipAiIconSolid,
  MicrochipAiIconThin,
  MicrophoneIconLight,
  MicrophoneIconRegular,
  MicrophoneIconSolid,
  MicrophoneIconThin,
  MicrophoneAltIconLight,
  MicrophoneAltIconRegular,
  MicrophoneAltIconSolid,
  MicrophoneAltIconThin,
  MicrophoneAltSlashIconLight,
  MicrophoneAltSlashIconRegular,
  MicrophoneAltSlashIconSolid,
  MicrophoneAltSlashIconThin,
  MicrophoneCirclePlusIconLight,
  MicrophoneCirclePlusIconRegular,
  MicrophoneCirclePlusIconSolid,
  MicrophoneCirclePlusIconThin,
  MicrophoneCircleXmarkIconLight,
  MicrophoneCircleXmarkIconRegular,
  MicrophoneCircleXmarkIconSolid,
  MicrophoneCircleXmarkIconThin,
  MicrophoneSignalMeterIconLight,
  MicrophoneSignalMeterIconRegular,
  MicrophoneSignalMeterIconSolid,
  MicrophoneSignalMeterIconThin,
  MicrophoneSlashIconLight,
  MicrophoneSlashIconRegular,
  MicrophoneSlashIconSolid,
  MicrophoneSlashIconThin,
  MicrophoneStandIconLight,
  MicrophoneStandIconRegular,
  MicrophoneStandIconSolid,
  MicrophoneStandIconThin,
  MicroscopeIconLight,
  MicroscopeIconRegular,
  MicroscopeIconSolid,
  MicroscopeIconThin,
  MicrowaveIconLight,
  MicrowaveIconRegular,
  MicrowaveIconSolid,
  MicrowaveIconThin,
  MidiIconLight,
  MidiIconRegular,
  MidiIconSolid,
  MidiIconThin,
  MillSignIconLight,
  MillSignIconRegular,
  MillSignIconSolid,
  MillSignIconThin,
  MinusIconLight,
  MinusIconRegular,
  MinusIconSolid,
  MinusIconThin,
  MinusOctagonIconLight,
  MinusOctagonIconRegular,
  MinusOctagonIconSolid,
  MinusOctagonIconThin,
  MinusSquareIconLight,
  MinusSquareIconRegular,
  MinusSquareIconSolid,
  MinusSquareIconThin,
  MistletoeIconLight,
  MistletoeIconRegular,
  MistletoeIconSolid,
  MistletoeIconThin,
  MittenIconLight,
  MittenIconRegular,
  MittenIconSolid,
  MittenIconThin,
  MobileIconLight,
  MobileIconRegular,
  MobileIconSolid,
  MobileIconThin,
  MobileAltIconLight,
  MobileAltIconRegular,
  MobileAltIconSolid,
  MobileAltIconThin,
  MobileAndroidAltIconLight,
  MobileAndroidAltIconRegular,
  MobileAndroidAltIconSolid,
  MobileAndroidAltIconThin,
  MobileArrowDownIconLight,
  MobileArrowDownIconRegular,
  MobileArrowDownIconSolid,
  MobileArrowDownIconThin,
  MobileButtonIconLight,
  MobileButtonIconRegular,
  MobileButtonIconSolid,
  MobileButtonIconThin,
  MobileIphoneIconLight,
  MobileIphoneIconRegular,
  MobileIphoneIconSolid,
  MobileIphoneIconThin,
  MobileRetroIconLight,
  MobileRetroIconRegular,
  MobileRetroIconSolid,
  MobileRetroIconThin,
  MobileRotateIconLight,
  MobileRotateIconRegular,
  MobileRotateIconSolid,
  MobileRotateIconThin,
  MobileRotateReverseIconLight,
  MobileRotateReverseIconRegular,
  MobileRotateReverseIconSolid,
  MobileRotateReverseIconThin,
  MobileSignalIconLight,
  MobileSignalIconRegular,
  MobileSignalIconSolid,
  MobileSignalIconThin,
  MobileSignalOutIconLight,
  MobileSignalOutIconRegular,
  MobileSignalOutIconSolid,
  MobileSignalOutIconThin,
  MobileSlashIconLight,
  MobileSlashIconRegular,
  MobileSlashIconSolid,
  MobileSlashIconThin,
  MobileVibrateIconLight,
  MobileVibrateIconRegular,
  MobileVibrateIconSolid,
  MobileVibrateIconThin,
  MobileVibrateSlashIconLight,
  MobileVibrateSlashIconRegular,
  MobileVibrateSlashIconSolid,
  MobileVibrateSlashIconThin,
  MoneyBillIconLight,
  MoneyBillIconRegular,
  MoneyBillIconSolid,
  MoneyBillIconThin,
  MoneyBill1IconLight,
  MoneyBill1IconRegular,
  MoneyBill1IconSolid,
  MoneyBill1IconThin,
  MoneyBill1WaveIconLight,
  MoneyBill1WaveIconRegular,
  MoneyBill1WaveIconSolid,
  MoneyBill1WaveIconThin,
  MoneyBillSimpleIconLight,
  MoneyBillSimpleIconRegular,
  MoneyBillSimpleIconSolid,
  MoneyBillSimpleIconThin,
  MoneyBillSimpleWaveIconLight,
  MoneyBillSimpleWaveIconRegular,
  MoneyBillSimpleWaveIconSolid,
  MoneyBillSimpleWaveIconThin,
  MoneyBillTransferIconLight,
  MoneyBillTransferIconRegular,
  MoneyBillTransferIconSolid,
  MoneyBillTransferIconThin,
  MoneyBillTrendUpIconLight,
  MoneyBillTrendUpIconRegular,
  MoneyBillTrendUpIconSolid,
  MoneyBillTrendUpIconThin,
  MoneyBillWaveIconLight,
  MoneyBillWaveIconRegular,
  MoneyBillWaveIconSolid,
  MoneyBillWaveIconThin,
  MoneyBillWheatIconLight,
  MoneyBillWheatIconRegular,
  MoneyBillWheatIconSolid,
  MoneyBillWheatIconThin,
  MoneyBillsIconLight,
  MoneyBillsIconRegular,
  MoneyBillsIconSolid,
  MoneyBillsIconThin,
  MoneyBillsAltIconLight,
  MoneyBillsAltIconRegular,
  MoneyBillsAltIconSolid,
  MoneyBillsAltIconThin,
  MoneyCheckIconLight,
  MoneyCheckIconRegular,
  MoneyCheckIconSolid,
  MoneyCheckIconThin,
  MoneyCheckAltIconLight,
  MoneyCheckAltIconRegular,
  MoneyCheckAltIconSolid,
  MoneyCheckAltIconThin,
  MoneyCheckDollarPenIconLight,
  MoneyCheckDollarPenIconRegular,
  MoneyCheckDollarPenIconSolid,
  MoneyCheckDollarPenIconThin,
  MoneyCheckEditIconLight,
  MoneyCheckEditIconRegular,
  MoneyCheckEditIconSolid,
  MoneyCheckEditIconThin,
  MoneyFromBracketIconLight,
  MoneyFromBracketIconRegular,
  MoneyFromBracketIconSolid,
  MoneyFromBracketIconThin,
  MoneySimpleFromBracketIconLight,
  MoneySimpleFromBracketIconRegular,
  MoneySimpleFromBracketIconSolid,
  MoneySimpleFromBracketIconThin,
  MonitorHeartRateIconLight,
  MonitorHeartRateIconRegular,
  MonitorHeartRateIconSolid,
  MonitorHeartRateIconThin,
  MonkeyIconLight,
  MonkeyIconRegular,
  MonkeyIconSolid,
  MonkeyIconThin,
  MonumentIconLight,
  MonumentIconRegular,
  MonumentIconSolid,
  MonumentIconThin,
  MoonIconLight,
  MoonIconRegular,
  MoonIconSolid,
  MoonIconThin,
  MoonCloudIconLight,
  MoonCloudIconRegular,
  MoonCloudIconSolid,
  MoonCloudIconThin,
  MoonFirstQuarterIconLight,
  MoonFirstQuarterIconRegular,
  MoonFirstQuarterIconSolid,
  MoonFirstQuarterIconThin,
  MoonFirstQuarterInverseIconLight,
  MoonFirstQuarterInverseIconRegular,
  MoonFirstQuarterInverseIconSolid,
  MoonFirstQuarterInverseIconThin,
  MoonFullIconLight,
  MoonFullIconRegular,
  MoonFullIconSolid,
  MoonFullIconThin,
  MoonFullInverseIconLight,
  MoonFullInverseIconRegular,
  MoonFullInverseIconSolid,
  MoonFullInverseIconThin,
  MoonStarIconLight,
  MoonStarIconRegular,
  MoonStarIconSolid,
  MoonStarIconThin,
  MoonStarsIconLight,
  MoonStarsIconRegular,
  MoonStarsIconSolid,
  MoonStarsIconThin,
  MoonWaningCrescentIconLight,
  MoonWaningCrescentIconRegular,
  MoonWaningCrescentIconSolid,
  MoonWaningCrescentIconThin,
  MoonWaningCrescentInverseIconLight,
  MoonWaningCrescentInverseIconRegular,
  MoonWaningCrescentInverseIconSolid,
  MoonWaningCrescentInverseIconThin,
  MoonWaningGibbousIconLight,
  MoonWaningGibbousIconRegular,
  MoonWaningGibbousIconSolid,
  MoonWaningGibbousIconThin,
  MoonWaningGibbousInverseIconLight,
  MoonWaningGibbousInverseIconRegular,
  MoonWaningGibbousInverseIconSolid,
  MoonWaningGibbousInverseIconThin,
  MopedIconLight,
  MopedIconRegular,
  MopedIconSolid,
  MopedIconThin,
  MortarPestleIconLight,
  MortarPestleIconRegular,
  MortarPestleIconSolid,
  MortarPestleIconThin,
  MosqueIconLight,
  MosqueIconRegular,
  MosqueIconSolid,
  MosqueIconThin,
  MosquitoIconLight,
  MosquitoIconRegular,
  MosquitoIconSolid,
  MosquitoIconThin,
  MosquitoNetIconLight,
  MosquitoNetIconRegular,
  MosquitoNetIconSolid,
  MosquitoNetIconThin,
  MotorcycleIconLight,
  MotorcycleIconRegular,
  MotorcycleIconSolid,
  MotorcycleIconThin,
  MoundIconLight,
  MoundIconRegular,
  MoundIconSolid,
  MoundIconThin,
  MountainIconLight,
  MountainIconRegular,
  MountainIconSolid,
  MountainIconThin,
  MountainCityIconLight,
  MountainCityIconRegular,
  MountainCityIconSolid,
  MountainCityIconThin,
  MountainSunIconLight,
  MountainSunIconRegular,
  MountainSunIconSolid,
  MountainSunIconThin,
  MountainsIconLight,
  MountainsIconRegular,
  MountainsIconSolid,
  MountainsIconThin,
  MouseFieldIconLight,
  MouseFieldIconRegular,
  MouseFieldIconSolid,
  MouseFieldIconThin,
  Mp3PlayerIconLight,
  Mp3PlayerIconRegular,
  Mp3PlayerIconSolid,
  Mp3PlayerIconThin,
  MugIconLight,
  MugIconRegular,
  MugIconSolid,
  MugIconThin,
  MugHotIconLight,
  MugHotIconRegular,
  MugHotIconSolid,
  MugHotIconThin,
  MugMarshmallowsIconLight,
  MugMarshmallowsIconRegular,
  MugMarshmallowsIconSolid,
  MugMarshmallowsIconThin,
  MugTeaIconLight,
  MugTeaIconRegular,
  MugTeaIconSolid,
  MugTeaIconThin,
  MugTeaSaucerIconLight,
  MugTeaSaucerIconRegular,
  MugTeaSaucerIconSolid,
  MugTeaSaucerIconThin,
  MushroomIconLight,
  MushroomIconRegular,
  MushroomIconSolid,
  MushroomIconThin,
  MusicIconLight,
  MusicIconRegular,
  MusicIconSolid,
  MusicIconThin,
  MusicAltIconLight,
  MusicAltIconRegular,
  MusicAltIconSolid,
  MusicAltIconThin,
  MusicAltSlashIconLight,
  MusicAltSlashIconRegular,
  MusicAltSlashIconSolid,
  MusicAltSlashIconThin,
  MusicMagnifyingGlassIconLight,
  MusicMagnifyingGlassIconRegular,
  MusicMagnifyingGlassIconSolid,
  MusicMagnifyingGlassIconThin,
  MusicSlashIconLight,
  MusicSlashIconRegular,
  MusicSlashIconSolid,
  MusicSlashIconThin,
  MustacheIconLight,
  MustacheIconRegular,
  MustacheIconSolid,
  MustacheIconThin,
} from "../../../icons/static/classic/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MVariants = {
  "light": MIconLight,
  "regular": MIconRegular,
  "solid": MIconSolid,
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
  "light": MaceIconLight,
  "regular": MaceIconRegular,
  "solid": MaceIconSolid,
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
  "light": MagicIconLight,
  "regular": MagicIconRegular,
  "solid": MagicIconSolid,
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
  "light": MagicWandSparklesIconLight,
  "regular": MagicWandSparklesIconRegular,
  "solid": MagicWandSparklesIconSolid,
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
  "light": MagnetIconLight,
  "regular": MagnetIconRegular,
  "solid": MagnetIconSolid,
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
  "light": MagnifyingGlassIconLight,
  "regular": MagnifyingGlassIconRegular,
  "solid": MagnifyingGlassIconSolid,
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
  "light": MagnifyingGlassArrowRightIconLight,
  "regular": MagnifyingGlassArrowRightIconRegular,
  "solid": MagnifyingGlassArrowRightIconSolid,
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
  "light": MagnifyingGlassArrowsRotateIconLight,
  "regular": MagnifyingGlassArrowsRotateIconRegular,
  "solid": MagnifyingGlassArrowsRotateIconSolid,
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
  "light": MagnifyingGlassChartIconLight,
  "regular": MagnifyingGlassChartIconRegular,
  "solid": MagnifyingGlassChartIconSolid,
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
  "light": MagnifyingGlassDollarIconLight,
  "regular": MagnifyingGlassDollarIconRegular,
  "solid": MagnifyingGlassDollarIconSolid,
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
  "light": MagnifyingGlassLocationIconLight,
  "regular": MagnifyingGlassLocationIconRegular,
  "solid": MagnifyingGlassLocationIconSolid,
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
  "light": MagnifyingGlassMinusIconLight,
  "regular": MagnifyingGlassMinusIconRegular,
  "solid": MagnifyingGlassMinusIconSolid,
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
  "light": MagnifyingGlassMusicIconLight,
  "regular": MagnifyingGlassMusicIconRegular,
  "solid": MagnifyingGlassMusicIconSolid,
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
  "light": MagnifyingGlassPlayIconLight,
  "regular": MagnifyingGlassPlayIconRegular,
  "solid": MagnifyingGlassPlayIconSolid,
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
  "light": MagnifyingGlassPlusIconLight,
  "regular": MagnifyingGlassPlusIconRegular,
  "solid": MagnifyingGlassPlusIconSolid,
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
  "light": MagnifyingGlassWaveformIconLight,
  "regular": MagnifyingGlassWaveformIconRegular,
  "solid": MagnifyingGlassWaveformIconSolid,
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
  "light": MailForwardIconLight,
  "regular": MailForwardIconRegular,
  "solid": MailForwardIconSolid,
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
  "light": MailReplyIconLight,
  "regular": MailReplyIconRegular,
  "solid": MailReplyIconSolid,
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
  "light": MailReplyAllIconLight,
  "regular": MailReplyAllIconRegular,
  "solid": MailReplyAllIconSolid,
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
  "light": MailboxIconLight,
  "regular": MailboxIconRegular,
  "solid": MailboxIconSolid,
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
  "light": MailboxFlagUpIconLight,
  "regular": MailboxFlagUpIconRegular,
  "solid": MailboxFlagUpIconSolid,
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
  "light": MailboxOpenEmptyIconLight,
  "regular": MailboxOpenEmptyIconRegular,
  "solid": MailboxOpenEmptyIconSolid,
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
  "light": MailboxOpenLetterIconLight,
  "regular": MailboxOpenLetterIconRegular,
  "solid": MailboxOpenLetterIconSolid,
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
  "light": MakiRollIconLight,
  "regular": MakiRollIconRegular,
  "solid": MakiRollIconSolid,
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
  "light": MalaysianRinggitSignIconLight,
  "regular": MalaysianRinggitSignIconRegular,
  "solid": MalaysianRinggitSignIconSolid,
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
  "light": MaleIconLight,
  "regular": MaleIconRegular,
  "solid": MaleIconSolid,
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
  "light": ManatSignIconLight,
  "regular": ManatSignIconRegular,
  "solid": ManatSignIconSolid,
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
  "light": MandolinIconLight,
  "regular": MandolinIconRegular,
  "solid": MandolinIconSolid,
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
  "light": MangoIconLight,
  "regular": MangoIconRegular,
  "solid": MangoIconSolid,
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
  "light": ManholeIconLight,
  "regular": ManholeIconRegular,
  "solid": ManholeIconSolid,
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
  "light": MapIconLight,
  "regular": MapIconRegular,
  "solid": MapIconSolid,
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
  "light": MapLocationIconLight,
  "regular": MapLocationIconRegular,
  "solid": MapLocationIconSolid,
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
  "light": MapLocationDotIconLight,
  "regular": MapLocationDotIconRegular,
  "solid": MapLocationDotIconSolid,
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
  "light": MapPinIconLight,
  "regular": MapPinIconRegular,
  "solid": MapPinIconSolid,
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
  "light": MapSignsIconLight,
  "regular": MapSignsIconRegular,
  "solid": MapSignsIconSolid,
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
  "light": MarkerIconLight,
  "regular": MarkerIconRegular,
  "solid": MarkerIconSolid,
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
  "light": MarsIconLight,
  "regular": MarsIconRegular,
  "solid": MarsIconSolid,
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
  "light": MarsAndVenusIconLight,
  "regular": MarsAndVenusIconRegular,
  "solid": MarsAndVenusIconSolid,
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
  "light": MarsAndVenusBurstIconLight,
  "regular": MarsAndVenusBurstIconRegular,
  "solid": MarsAndVenusBurstIconSolid,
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
  "light": MarsDoubleIconLight,
  "regular": MarsDoubleIconRegular,
  "solid": MarsDoubleIconSolid,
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
  "light": MarsStrokeIconLight,
  "regular": MarsStrokeIconRegular,
  "solid": MarsStrokeIconSolid,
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
  "light": MarsStrokeHIconLight,
  "regular": MarsStrokeHIconRegular,
  "solid": MarsStrokeHIconSolid,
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
  "light": MarsStrokeUpIconLight,
  "regular": MarsStrokeUpIconRegular,
  "solid": MarsStrokeUpIconSolid,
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
  "light": MaskIconLight,
  "regular": MaskIconRegular,
  "solid": MaskIconSolid,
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
  "light": MaskFaceIconLight,
  "regular": MaskFaceIconRegular,
  "solid": MaskFaceIconSolid,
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
  "light": MaskSnorkelIconLight,
  "regular": MaskSnorkelIconRegular,
  "solid": MaskSnorkelIconSolid,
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
  "light": MaskVentilatorIconLight,
  "regular": MaskVentilatorIconRegular,
  "solid": MaskVentilatorIconSolid,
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
  "light": MasksTheaterIconLight,
  "regular": MasksTheaterIconRegular,
  "solid": MasksTheaterIconSolid,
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
  "light": MattressPillowIconLight,
  "regular": MattressPillowIconRegular,
  "solid": MattressPillowIconSolid,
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
  "light": MeatIconLight,
  "regular": MeatIconRegular,
  "solid": MeatIconSolid,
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
  "light": MedalIconLight,
  "regular": MedalIconRegular,
  "solid": MedalIconSolid,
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
  "light": MedkitIconLight,
  "regular": MedkitIconRegular,
  "solid": MedkitIconSolid,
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
  "light": MeerkatIconLight,
  "regular": MeerkatIconRegular,
  "solid": MeerkatIconSolid,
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
  "light": MegaphoneIconLight,
  "regular": MegaphoneIconRegular,
  "solid": MegaphoneIconSolid,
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
  "light": MelonIconLight,
  "regular": MelonIconRegular,
  "solid": MelonIconSolid,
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
  "light": MelonSliceIconLight,
  "regular": MelonSliceIconRegular,
  "solid": MelonSliceIconSolid,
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
  "light": MemoIconLight,
  "regular": MemoIconRegular,
  "solid": MemoIconSolid,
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
  "light": MemoCircleCheckIconLight,
  "regular": MemoCircleCheckIconRegular,
  "solid": MemoCircleCheckIconSolid,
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
  "light": MemoCircleInfoIconLight,
  "regular": MemoCircleInfoIconRegular,
  "solid": MemoCircleInfoIconSolid,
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
  "light": MemoPadIconLight,
  "regular": MemoPadIconRegular,
  "solid": MemoPadIconSolid,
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
  "light": MemoryIconLight,
  "regular": MemoryIconRegular,
  "solid": MemoryIconSolid,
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
  "light": MenorahIconLight,
  "regular": MenorahIconRegular,
  "solid": MenorahIconSolid,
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
  "light": MercuryIconLight,
  "regular": MercuryIconRegular,
  "solid": MercuryIconSolid,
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
  "light": MergeIconLight,
  "regular": MergeIconRegular,
  "solid": MergeIconSolid,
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
  "light": MessageArrowUpRightIconLight,
  "regular": MessageArrowUpRightIconRegular,
  "solid": MessageArrowUpRightIconSolid,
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
  "light": MessageBotIconLight,
  "regular": MessageBotIconRegular,
  "solid": MessageBotIconSolid,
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
  "light": MessageCodeIconLight,
  "regular": MessageCodeIconRegular,
  "solid": MessageCodeIconSolid,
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
  "light": MessageDotIconLight,
  "regular": MessageDotIconRegular,
  "solid": MessageDotIconSolid,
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
  "light": MessageHeartIconLight,
  "regular": MessageHeartIconRegular,
  "solid": MessageHeartIconSolid,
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
  "light": MessageQuestionIconLight,
  "regular": MessageQuestionIconRegular,
  "solid": MessageQuestionIconSolid,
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
  "light": MessageSmsIconLight,
  "regular": MessageSmsIconRegular,
  "solid": MessageSmsIconSolid,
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
  "light": MessageWaveformIconLight,
  "regular": MessageWaveformIconRegular,
  "solid": MessageWaveformIconSolid,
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
  "light": MessagesQuestionIconLight,
  "regular": MessagesQuestionIconRegular,
  "solid": MessagesQuestionIconSolid,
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
  "light": MeteorIconLight,
  "regular": MeteorIconRegular,
  "solid": MeteorIconSolid,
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
  "light": MeterIconLight,
  "regular": MeterIconRegular,
  "solid": MeterIconSolid,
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
  "light": MeterBoltIconLight,
  "regular": MeterBoltIconRegular,
  "solid": MeterBoltIconSolid,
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
  "light": MeterDropletIconLight,
  "regular": MeterDropletIconRegular,
  "solid": MeterDropletIconSolid,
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
  "light": MeterFireIconLight,
  "regular": MeterFireIconRegular,
  "solid": MeterFireIconSolid,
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
  "light": MicrochipIconLight,
  "regular": MicrochipIconRegular,
  "solid": MicrochipIconSolid,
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
  "light": MicrochipAiIconLight,
  "regular": MicrochipAiIconRegular,
  "solid": MicrochipAiIconSolid,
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
  "light": MicrophoneIconLight,
  "regular": MicrophoneIconRegular,
  "solid": MicrophoneIconSolid,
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
  "light": MicrophoneAltIconLight,
  "regular": MicrophoneAltIconRegular,
  "solid": MicrophoneAltIconSolid,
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
  "light": MicrophoneAltSlashIconLight,
  "regular": MicrophoneAltSlashIconRegular,
  "solid": MicrophoneAltSlashIconSolid,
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
  "light": MicrophoneCirclePlusIconLight,
  "regular": MicrophoneCirclePlusIconRegular,
  "solid": MicrophoneCirclePlusIconSolid,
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
  "light": MicrophoneCircleXmarkIconLight,
  "regular": MicrophoneCircleXmarkIconRegular,
  "solid": MicrophoneCircleXmarkIconSolid,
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
  "light": MicrophoneSignalMeterIconLight,
  "regular": MicrophoneSignalMeterIconRegular,
  "solid": MicrophoneSignalMeterIconSolid,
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
  "light": MicrophoneSlashIconLight,
  "regular": MicrophoneSlashIconRegular,
  "solid": MicrophoneSlashIconSolid,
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
  "light": MicrophoneStandIconLight,
  "regular": MicrophoneStandIconRegular,
  "solid": MicrophoneStandIconSolid,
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
  "light": MicroscopeIconLight,
  "regular": MicroscopeIconRegular,
  "solid": MicroscopeIconSolid,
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
  "light": MicrowaveIconLight,
  "regular": MicrowaveIconRegular,
  "solid": MicrowaveIconSolid,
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
  "light": MidiIconLight,
  "regular": MidiIconRegular,
  "solid": MidiIconSolid,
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
  "light": MillSignIconLight,
  "regular": MillSignIconRegular,
  "solid": MillSignIconSolid,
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
  "solid": MinusIconSolid,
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
  "light": MinusOctagonIconLight,
  "regular": MinusOctagonIconRegular,
  "solid": MinusOctagonIconSolid,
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
  "light": MinusSquareIconLight,
  "regular": MinusSquareIconRegular,
  "solid": MinusSquareIconSolid,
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
  "light": MistletoeIconLight,
  "regular": MistletoeIconRegular,
  "solid": MistletoeIconSolid,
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
  "light": MittenIconLight,
  "regular": MittenIconRegular,
  "solid": MittenIconSolid,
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
  "light": MobileIconLight,
  "regular": MobileIconRegular,
  "solid": MobileIconSolid,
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
  "light": MobileAltIconLight,
  "regular": MobileAltIconRegular,
  "solid": MobileAltIconSolid,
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
  "light": MobileAndroidAltIconLight,
  "regular": MobileAndroidAltIconRegular,
  "solid": MobileAndroidAltIconSolid,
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
  "light": MobileArrowDownIconLight,
  "regular": MobileArrowDownIconRegular,
  "solid": MobileArrowDownIconSolid,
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
  "light": MobileButtonIconLight,
  "regular": MobileButtonIconRegular,
  "solid": MobileButtonIconSolid,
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
  "light": MobileIphoneIconLight,
  "regular": MobileIphoneIconRegular,
  "solid": MobileIphoneIconSolid,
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
  "light": MobileRetroIconLight,
  "regular": MobileRetroIconRegular,
  "solid": MobileRetroIconSolid,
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
  "light": MobileRotateIconLight,
  "regular": MobileRotateIconRegular,
  "solid": MobileRotateIconSolid,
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
  "light": MobileRotateReverseIconLight,
  "regular": MobileRotateReverseIconRegular,
  "solid": MobileRotateReverseIconSolid,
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
  "light": MobileSignalIconLight,
  "regular": MobileSignalIconRegular,
  "solid": MobileSignalIconSolid,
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
  "light": MobileSignalOutIconLight,
  "regular": MobileSignalOutIconRegular,
  "solid": MobileSignalOutIconSolid,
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
  "light": MobileSlashIconLight,
  "regular": MobileSlashIconRegular,
  "solid": MobileSlashIconSolid,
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
  "light": MobileVibrateIconLight,
  "regular": MobileVibrateIconRegular,
  "solid": MobileVibrateIconSolid,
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
  "light": MobileVibrateSlashIconLight,
  "regular": MobileVibrateSlashIconRegular,
  "solid": MobileVibrateSlashIconSolid,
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
  "light": MoneyBillIconLight,
  "regular": MoneyBillIconRegular,
  "solid": MoneyBillIconSolid,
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
  "light": MoneyBill1IconLight,
  "regular": MoneyBill1IconRegular,
  "solid": MoneyBill1IconSolid,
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
  "light": MoneyBill1WaveIconLight,
  "regular": MoneyBill1WaveIconRegular,
  "solid": MoneyBill1WaveIconSolid,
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
  "light": MoneyBillSimpleIconLight,
  "regular": MoneyBillSimpleIconRegular,
  "solid": MoneyBillSimpleIconSolid,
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
  "light": MoneyBillSimpleWaveIconLight,
  "regular": MoneyBillSimpleWaveIconRegular,
  "solid": MoneyBillSimpleWaveIconSolid,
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
  "light": MoneyBillTransferIconLight,
  "regular": MoneyBillTransferIconRegular,
  "solid": MoneyBillTransferIconSolid,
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
  "light": MoneyBillTrendUpIconLight,
  "regular": MoneyBillTrendUpIconRegular,
  "solid": MoneyBillTrendUpIconSolid,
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
  "light": MoneyBillWaveIconLight,
  "regular": MoneyBillWaveIconRegular,
  "solid": MoneyBillWaveIconSolid,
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
  "light": MoneyBillWheatIconLight,
  "regular": MoneyBillWheatIconRegular,
  "solid": MoneyBillWheatIconSolid,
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
  "light": MoneyBillsIconLight,
  "regular": MoneyBillsIconRegular,
  "solid": MoneyBillsIconSolid,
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
  "light": MoneyBillsAltIconLight,
  "regular": MoneyBillsAltIconRegular,
  "solid": MoneyBillsAltIconSolid,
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
  "light": MoneyCheckIconLight,
  "regular": MoneyCheckIconRegular,
  "solid": MoneyCheckIconSolid,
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
  "light": MoneyCheckAltIconLight,
  "regular": MoneyCheckAltIconRegular,
  "solid": MoneyCheckAltIconSolid,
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
  "light": MoneyCheckDollarPenIconLight,
  "regular": MoneyCheckDollarPenIconRegular,
  "solid": MoneyCheckDollarPenIconSolid,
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
  "light": MoneyCheckEditIconLight,
  "regular": MoneyCheckEditIconRegular,
  "solid": MoneyCheckEditIconSolid,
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
  "light": MoneyFromBracketIconLight,
  "regular": MoneyFromBracketIconRegular,
  "solid": MoneyFromBracketIconSolid,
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
  "light": MoneySimpleFromBracketIconLight,
  "regular": MoneySimpleFromBracketIconRegular,
  "solid": MoneySimpleFromBracketIconSolid,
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
  "light": MonitorHeartRateIconLight,
  "regular": MonitorHeartRateIconRegular,
  "solid": MonitorHeartRateIconSolid,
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
  "light": MonkeyIconLight,
  "regular": MonkeyIconRegular,
  "solid": MonkeyIconSolid,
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
  "light": MonumentIconLight,
  "regular": MonumentIconRegular,
  "solid": MonumentIconSolid,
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
  "solid": MoonIconSolid,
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
  "light": MoonCloudIconLight,
  "regular": MoonCloudIconRegular,
  "solid": MoonCloudIconSolid,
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
  "light": MoonFirstQuarterIconLight,
  "regular": MoonFirstQuarterIconRegular,
  "solid": MoonFirstQuarterIconSolid,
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
  "light": MoonFirstQuarterInverseIconLight,
  "regular": MoonFirstQuarterInverseIconRegular,
  "solid": MoonFirstQuarterInverseIconSolid,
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
  "light": MoonFullIconLight,
  "regular": MoonFullIconRegular,
  "solid": MoonFullIconSolid,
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
  "light": MoonFullInverseIconLight,
  "regular": MoonFullInverseIconRegular,
  "solid": MoonFullInverseIconSolid,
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
  "light": MoonStarIconLight,
  "regular": MoonStarIconRegular,
  "solid": MoonStarIconSolid,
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
  "light": MoonStarsIconLight,
  "regular": MoonStarsIconRegular,
  "solid": MoonStarsIconSolid,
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
  "light": MoonWaningCrescentIconLight,
  "regular": MoonWaningCrescentIconRegular,
  "solid": MoonWaningCrescentIconSolid,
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
  "light": MoonWaningCrescentInverseIconLight,
  "regular": MoonWaningCrescentInverseIconRegular,
  "solid": MoonWaningCrescentInverseIconSolid,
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
  "light": MoonWaningGibbousIconLight,
  "regular": MoonWaningGibbousIconRegular,
  "solid": MoonWaningGibbousIconSolid,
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
  "light": MoonWaningGibbousInverseIconLight,
  "regular": MoonWaningGibbousInverseIconRegular,
  "solid": MoonWaningGibbousInverseIconSolid,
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
  "light": MopedIconLight,
  "regular": MopedIconRegular,
  "solid": MopedIconSolid,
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
  "light": MortarPestleIconLight,
  "regular": MortarPestleIconRegular,
  "solid": MortarPestleIconSolid,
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
  "light": MosqueIconLight,
  "regular": MosqueIconRegular,
  "solid": MosqueIconSolid,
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
  "light": MosquitoIconLight,
  "regular": MosquitoIconRegular,
  "solid": MosquitoIconSolid,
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
  "light": MosquitoNetIconLight,
  "regular": MosquitoNetIconRegular,
  "solid": MosquitoNetIconSolid,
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
  "light": MotorcycleIconLight,
  "regular": MotorcycleIconRegular,
  "solid": MotorcycleIconSolid,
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
  "solid": MoundIconSolid,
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
  "light": MountainIconLight,
  "regular": MountainIconRegular,
  "solid": MountainIconSolid,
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
  "light": MountainCityIconLight,
  "regular": MountainCityIconRegular,
  "solid": MountainCityIconSolid,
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
  "light": MountainSunIconLight,
  "regular": MountainSunIconRegular,
  "solid": MountainSunIconSolid,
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
  "light": MountainsIconLight,
  "regular": MountainsIconRegular,
  "solid": MountainsIconSolid,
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
  "light": MouseFieldIconLight,
  "regular": MouseFieldIconRegular,
  "solid": MouseFieldIconSolid,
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
  "light": Mp3PlayerIconLight,
  "regular": Mp3PlayerIconRegular,
  "solid": Mp3PlayerIconSolid,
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
  "light": MugIconLight,
  "regular": MugIconRegular,
  "solid": MugIconSolid,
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
  "light": MugHotIconLight,
  "regular": MugHotIconRegular,
  "solid": MugHotIconSolid,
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
  "light": MugMarshmallowsIconLight,
  "regular": MugMarshmallowsIconRegular,
  "solid": MugMarshmallowsIconSolid,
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
  "light": MugTeaIconLight,
  "regular": MugTeaIconRegular,
  "solid": MugTeaIconSolid,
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
  "light": MugTeaSaucerIconLight,
  "regular": MugTeaSaucerIconRegular,
  "solid": MugTeaSaucerIconSolid,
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
  "light": MushroomIconLight,
  "regular": MushroomIconRegular,
  "solid": MushroomIconSolid,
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
  "light": MusicIconLight,
  "regular": MusicIconRegular,
  "solid": MusicIconSolid,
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
  "light": MusicAltIconLight,
  "regular": MusicAltIconRegular,
  "solid": MusicAltIconSolid,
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
  "light": MusicAltSlashIconLight,
  "regular": MusicAltSlashIconRegular,
  "solid": MusicAltSlashIconSolid,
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
  "light": MusicMagnifyingGlassIconLight,
  "regular": MusicMagnifyingGlassIconRegular,
  "solid": MusicMagnifyingGlassIconSolid,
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
  "light": MusicSlashIconLight,
  "regular": MusicSlashIconRegular,
  "solid": MusicSlashIconSolid,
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
  "light": MustacheIconLight,
  "regular": MustacheIconRegular,
  "solid": MustacheIconSolid,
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
