import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserMicrophoneIconLight as UserMicrophoneIconLightClassic, UserMicrophoneIconRegular as UserMicrophoneIconRegularClassic, UserMicrophoneIconSolid as UserMicrophoneIconSolidClassic, UserMicrophoneIconThin as UserMicrophoneIconThinClassic } from "../static/classic/u.js";
import { UserMicrophoneIconDefault as UserMicrophoneIconDefaultDuotone, UserMicrophoneIconLight as UserMicrophoneIconLightDuotone, UserMicrophoneIconRegular as UserMicrophoneIconRegularDuotone, UserMicrophoneIconThin as UserMicrophoneIconThinDuotone } from "../static/duotone/u.js";
import { UserMicrophoneIconLight as UserMicrophoneIconLightSharp, UserMicrophoneIconRegular as UserMicrophoneIconRegularSharp, UserMicrophoneIconSolid as UserMicrophoneIconSolidSharp, UserMicrophoneIconThin as UserMicrophoneIconThinSharp } from "../static/sharp/u.js";
import { UserMicrophoneIconLight as UserMicrophoneIconLightSharpDuotone, UserMicrophoneIconRegular as UserMicrophoneIconRegularSharpDuotone, UserMicrophoneIconSolid as UserMicrophoneIconSolidSharpDuotone, UserMicrophoneIconThin as UserMicrophoneIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserMicrophoneIconLightClassic,
    "regular": UserMicrophoneIconRegularClassic,
    "solid": UserMicrophoneIconSolidClassic,
    "thin": UserMicrophoneIconThinClassic,
  },
  "duotone": {
    "default": UserMicrophoneIconDefaultDuotone,
    "light": UserMicrophoneIconLightDuotone,
    "regular": UserMicrophoneIconRegularDuotone,
    "thin": UserMicrophoneIconThinDuotone,
  },
  "sharp": {
    "light": UserMicrophoneIconLightSharp,
    "regular": UserMicrophoneIconRegularSharp,
    "solid": UserMicrophoneIconSolidSharp,
    "thin": UserMicrophoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserMicrophoneIconLightSharpDuotone,
    "regular": UserMicrophoneIconRegularSharpDuotone,
    "solid": UserMicrophoneIconSolidSharpDuotone,
    "thin": UserMicrophoneIconThinSharpDuotone,
  },
};

export const UserMicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
