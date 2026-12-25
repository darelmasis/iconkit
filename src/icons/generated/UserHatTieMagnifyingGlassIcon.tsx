import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHatTieMagnifyingGlassIconLight as UserHatTieMagnifyingGlassIconLightClassic, UserHatTieMagnifyingGlassIconRegular as UserHatTieMagnifyingGlassIconRegularClassic, UserHatTieMagnifyingGlassIconSolid as UserHatTieMagnifyingGlassIconSolidClassic, UserHatTieMagnifyingGlassIconThin as UserHatTieMagnifyingGlassIconThinClassic } from "../static/classic/u.js";
import { UserHatTieMagnifyingGlassIconDefault as UserHatTieMagnifyingGlassIconDefaultDuotone, UserHatTieMagnifyingGlassIconLight as UserHatTieMagnifyingGlassIconLightDuotone, UserHatTieMagnifyingGlassIconRegular as UserHatTieMagnifyingGlassIconRegularDuotone, UserHatTieMagnifyingGlassIconThin as UserHatTieMagnifyingGlassIconThinDuotone } from "../static/duotone/u.js";
import { UserHatTieMagnifyingGlassIconLight as UserHatTieMagnifyingGlassIconLightSharp, UserHatTieMagnifyingGlassIconRegular as UserHatTieMagnifyingGlassIconRegularSharp, UserHatTieMagnifyingGlassIconSolid as UserHatTieMagnifyingGlassIconSolidSharp, UserHatTieMagnifyingGlassIconThin as UserHatTieMagnifyingGlassIconThinSharp } from "../static/sharp/u.js";
import { UserHatTieMagnifyingGlassIconLight as UserHatTieMagnifyingGlassIconLightSharpDuotone, UserHatTieMagnifyingGlassIconRegular as UserHatTieMagnifyingGlassIconRegularSharpDuotone, UserHatTieMagnifyingGlassIconSolid as UserHatTieMagnifyingGlassIconSolidSharpDuotone, UserHatTieMagnifyingGlassIconThin as UserHatTieMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHatTieMagnifyingGlassIconLightClassic,
    "regular": UserHatTieMagnifyingGlassIconRegularClassic,
    "solid": UserHatTieMagnifyingGlassIconSolidClassic,
    "thin": UserHatTieMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": UserHatTieMagnifyingGlassIconDefaultDuotone,
    "light": UserHatTieMagnifyingGlassIconLightDuotone,
    "regular": UserHatTieMagnifyingGlassIconRegularDuotone,
    "thin": UserHatTieMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": UserHatTieMagnifyingGlassIconLightSharp,
    "regular": UserHatTieMagnifyingGlassIconRegularSharp,
    "solid": UserHatTieMagnifyingGlassIconSolidSharp,
    "thin": UserHatTieMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHatTieMagnifyingGlassIconLightSharpDuotone,
    "regular": UserHatTieMagnifyingGlassIconRegularSharpDuotone,
    "solid": UserHatTieMagnifyingGlassIconSolidSharpDuotone,
    "thin": UserHatTieMagnifyingGlassIconThinSharpDuotone,
  },
};

export const UserHatTieMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
