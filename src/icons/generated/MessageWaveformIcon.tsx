import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageWaveformIconLight as MessageWaveformIconLightClassic, MessageWaveformIconRegular as MessageWaveformIconRegularClassic, MessageWaveformIconSolid as MessageWaveformIconSolidClassic, MessageWaveformIconThin as MessageWaveformIconThinClassic } from "../static/classic/m.js";
import { MessageWaveformIconDefault as MessageWaveformIconDefaultDuotone, MessageWaveformIconLight as MessageWaveformIconLightDuotone, MessageWaveformIconRegular as MessageWaveformIconRegularDuotone, MessageWaveformIconThin as MessageWaveformIconThinDuotone } from "../static/duotone/m.js";
import { MessageWaveformIconLight as MessageWaveformIconLightSharp, MessageWaveformIconRegular as MessageWaveformIconRegularSharp, MessageWaveformIconSolid as MessageWaveformIconSolidSharp, MessageWaveformIconThin as MessageWaveformIconThinSharp } from "../static/sharp/m.js";
import { MessageWaveformIconLight as MessageWaveformIconLightSharpDuotone, MessageWaveformIconRegular as MessageWaveformIconRegularSharpDuotone, MessageWaveformIconSolid as MessageWaveformIconSolidSharpDuotone, MessageWaveformIconThin as MessageWaveformIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageWaveformIconLightClassic,
    "regular": MessageWaveformIconRegularClassic,
    "solid": MessageWaveformIconSolidClassic,
    "thin": MessageWaveformIconThinClassic,
  },
  "duotone": {
    "default": MessageWaveformIconDefaultDuotone,
    "light": MessageWaveformIconLightDuotone,
    "regular": MessageWaveformIconRegularDuotone,
    "thin": MessageWaveformIconThinDuotone,
  },
  "sharp": {
    "light": MessageWaveformIconLightSharp,
    "regular": MessageWaveformIconRegularSharp,
    "solid": MessageWaveformIconSolidSharp,
    "thin": MessageWaveformIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageWaveformIconLightSharpDuotone,
    "regular": MessageWaveformIconRegularSharpDuotone,
    "solid": MessageWaveformIconSolidSharpDuotone,
    "thin": MessageWaveformIconThinSharpDuotone,
  },
};

export const MessageWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
