import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHeadsetIconLight as UserHeadsetIconLightClassic, UserHeadsetIconRegular as UserHeadsetIconRegularClassic, UserHeadsetIconSolid as UserHeadsetIconSolidClassic, UserHeadsetIconThin as UserHeadsetIconThinClassic } from "../static/classic/u.js";
import { UserHeadsetIconDefault as UserHeadsetIconDefaultDuotone, UserHeadsetIconLight as UserHeadsetIconLightDuotone, UserHeadsetIconRegular as UserHeadsetIconRegularDuotone, UserHeadsetIconThin as UserHeadsetIconThinDuotone } from "../static/duotone/u.js";
import { UserHeadsetIconLight as UserHeadsetIconLightSharp, UserHeadsetIconRegular as UserHeadsetIconRegularSharp, UserHeadsetIconSolid as UserHeadsetIconSolidSharp, UserHeadsetIconThin as UserHeadsetIconThinSharp } from "../static/sharp/u.js";
import { UserHeadsetIconLight as UserHeadsetIconLightSharpDuotone, UserHeadsetIconRegular as UserHeadsetIconRegularSharpDuotone, UserHeadsetIconSolid as UserHeadsetIconSolidSharpDuotone, UserHeadsetIconThin as UserHeadsetIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHeadsetIconLightClassic,
    "regular": UserHeadsetIconRegularClassic,
    "solid": UserHeadsetIconSolidClassic,
    "thin": UserHeadsetIconThinClassic,
  },
  "duotone": {
    "default": UserHeadsetIconDefaultDuotone,
    "light": UserHeadsetIconLightDuotone,
    "regular": UserHeadsetIconRegularDuotone,
    "thin": UserHeadsetIconThinDuotone,
  },
  "sharp": {
    "light": UserHeadsetIconLightSharp,
    "regular": UserHeadsetIconRegularSharp,
    "solid": UserHeadsetIconSolidSharp,
    "thin": UserHeadsetIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHeadsetIconLightSharpDuotone,
    "regular": UserHeadsetIconRegularSharpDuotone,
    "solid": UserHeadsetIconSolidSharpDuotone,
    "thin": UserHeadsetIconThinSharpDuotone,
  },
};

export const UserHeadsetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
