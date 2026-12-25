import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserVneckHairLongIconLight as UserVneckHairLongIconLightClassic, UserVneckHairLongIconRegular as UserVneckHairLongIconRegularClassic, UserVneckHairLongIconSolid as UserVneckHairLongIconSolidClassic, UserVneckHairLongIconThin as UserVneckHairLongIconThinClassic } from "../static/classic/u.js";
import { UserVneckHairLongIconDefault as UserVneckHairLongIconDefaultDuotone, UserVneckHairLongIconLight as UserVneckHairLongIconLightDuotone, UserVneckHairLongIconRegular as UserVneckHairLongIconRegularDuotone, UserVneckHairLongIconThin as UserVneckHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserVneckHairLongIconLight as UserVneckHairLongIconLightSharp, UserVneckHairLongIconRegular as UserVneckHairLongIconRegularSharp, UserVneckHairLongIconSolid as UserVneckHairLongIconSolidSharp, UserVneckHairLongIconThin as UserVneckHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserVneckHairLongIconLight as UserVneckHairLongIconLightSharpDuotone, UserVneckHairLongIconRegular as UserVneckHairLongIconRegularSharpDuotone, UserVneckHairLongIconSolid as UserVneckHairLongIconSolidSharpDuotone, UserVneckHairLongIconThin as UserVneckHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserVneckHairLongIconLightClassic,
    "regular": UserVneckHairLongIconRegularClassic,
    "solid": UserVneckHairLongIconSolidClassic,
    "thin": UserVneckHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserVneckHairLongIconDefaultDuotone,
    "light": UserVneckHairLongIconLightDuotone,
    "regular": UserVneckHairLongIconRegularDuotone,
    "thin": UserVneckHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserVneckHairLongIconLightSharp,
    "regular": UserVneckHairLongIconRegularSharp,
    "solid": UserVneckHairLongIconSolidSharp,
    "thin": UserVneckHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserVneckHairLongIconLightSharpDuotone,
    "regular": UserVneckHairLongIconRegularSharpDuotone,
    "solid": UserVneckHairLongIconSolidSharpDuotone,
    "thin": UserVneckHairLongIconThinSharpDuotone,
  },
};

export const UserVneckHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
