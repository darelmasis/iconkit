import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserMusicIconLight as UserMusicIconLightClassic, UserMusicIconRegular as UserMusicIconRegularClassic, UserMusicIconSolid as UserMusicIconSolidClassic, UserMusicIconThin as UserMusicIconThinClassic } from "../static/classic/u.js";
import { UserMusicIconDefault as UserMusicIconDefaultDuotone, UserMusicIconLight as UserMusicIconLightDuotone, UserMusicIconRegular as UserMusicIconRegularDuotone, UserMusicIconThin as UserMusicIconThinDuotone } from "../static/duotone/u.js";
import { UserMusicIconLight as UserMusicIconLightSharp, UserMusicIconRegular as UserMusicIconRegularSharp, UserMusicIconSolid as UserMusicIconSolidSharp, UserMusicIconThin as UserMusicIconThinSharp } from "../static/sharp/u.js";
import { UserMusicIconLight as UserMusicIconLightSharpDuotone, UserMusicIconRegular as UserMusicIconRegularSharpDuotone, UserMusicIconSolid as UserMusicIconSolidSharpDuotone, UserMusicIconThin as UserMusicIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserMusicIconLightClassic,
    "regular": UserMusicIconRegularClassic,
    "solid": UserMusicIconSolidClassic,
    "thin": UserMusicIconThinClassic,
  },
  "duotone": {
    "default": UserMusicIconDefaultDuotone,
    "light": UserMusicIconLightDuotone,
    "regular": UserMusicIconRegularDuotone,
    "thin": UserMusicIconThinDuotone,
  },
  "sharp": {
    "light": UserMusicIconLightSharp,
    "regular": UserMusicIconRegularSharp,
    "solid": UserMusicIconSolidSharp,
    "thin": UserMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserMusicIconLightSharpDuotone,
    "regular": UserMusicIconRegularSharpDuotone,
    "solid": UserMusicIconSolidSharpDuotone,
    "thin": UserMusicIconThinSharpDuotone,
  },
};

export const UserMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
