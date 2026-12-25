import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserBeardBoltIconLight as UserBeardBoltIconLightClassic, UserBeardBoltIconRegular as UserBeardBoltIconRegularClassic, UserBeardBoltIconSolid as UserBeardBoltIconSolidClassic, UserBeardBoltIconThin as UserBeardBoltIconThinClassic } from "../static/classic/u.js";
import { UserBeardBoltIconDefault as UserBeardBoltIconDefaultDuotone, UserBeardBoltIconLight as UserBeardBoltIconLightDuotone, UserBeardBoltIconRegular as UserBeardBoltIconRegularDuotone, UserBeardBoltIconThin as UserBeardBoltIconThinDuotone } from "../static/duotone/u.js";
import { UserBeardBoltIconLight as UserBeardBoltIconLightSharp, UserBeardBoltIconRegular as UserBeardBoltIconRegularSharp, UserBeardBoltIconSolid as UserBeardBoltIconSolidSharp, UserBeardBoltIconThin as UserBeardBoltIconThinSharp } from "../static/sharp/u.js";
import { UserBeardBoltIconLight as UserBeardBoltIconLightSharpDuotone, UserBeardBoltIconRegular as UserBeardBoltIconRegularSharpDuotone, UserBeardBoltIconSolid as UserBeardBoltIconSolidSharpDuotone, UserBeardBoltIconThin as UserBeardBoltIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserBeardBoltIconLightClassic,
    "regular": UserBeardBoltIconRegularClassic,
    "solid": UserBeardBoltIconSolidClassic,
    "thin": UserBeardBoltIconThinClassic,
  },
  "duotone": {
    "default": UserBeardBoltIconDefaultDuotone,
    "light": UserBeardBoltIconLightDuotone,
    "regular": UserBeardBoltIconRegularDuotone,
    "thin": UserBeardBoltIconThinDuotone,
  },
  "sharp": {
    "light": UserBeardBoltIconLightSharp,
    "regular": UserBeardBoltIconRegularSharp,
    "solid": UserBeardBoltIconSolidSharp,
    "thin": UserBeardBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserBeardBoltIconLightSharpDuotone,
    "regular": UserBeardBoltIconRegularSharpDuotone,
    "solid": UserBeardBoltIconSolidSharpDuotone,
    "thin": UserBeardBoltIconThinSharpDuotone,
  },
};

export const UserBeardBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
