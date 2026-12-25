import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserBeardIconLight as UserBeardIconLightClassic, UserBeardIconRegular as UserBeardIconRegularClassic, UserBeardIconSolid as UserBeardIconSolidClassic, UserBeardIconThin as UserBeardIconThinClassic } from "../static/classic/u.js";
import { UserBeardIconDefault as UserBeardIconDefaultDuotone, UserBeardIconLight as UserBeardIconLightDuotone, UserBeardIconRegular as UserBeardIconRegularDuotone, UserBeardIconThin as UserBeardIconThinDuotone } from "../static/duotone/u.js";
import { UserBeardIconLight as UserBeardIconLightSharp, UserBeardIconRegular as UserBeardIconRegularSharp, UserBeardIconSolid as UserBeardIconSolidSharp, UserBeardIconThin as UserBeardIconThinSharp } from "../static/sharp/u.js";
import { UserBeardIconLight as UserBeardIconLightSharpDuotone, UserBeardIconRegular as UserBeardIconRegularSharpDuotone, UserBeardIconSolid as UserBeardIconSolidSharpDuotone, UserBeardIconThin as UserBeardIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserBeardIconLightClassic,
    "regular": UserBeardIconRegularClassic,
    "solid": UserBeardIconSolidClassic,
    "thin": UserBeardIconThinClassic,
  },
  "duotone": {
    "default": UserBeardIconDefaultDuotone,
    "light": UserBeardIconLightDuotone,
    "regular": UserBeardIconRegularDuotone,
    "thin": UserBeardIconThinDuotone,
  },
  "sharp": {
    "light": UserBeardIconLightSharp,
    "regular": UserBeardIconRegularSharp,
    "solid": UserBeardIconSolidSharp,
    "thin": UserBeardIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserBeardIconLightSharpDuotone,
    "regular": UserBeardIconRegularSharpDuotone,
    "solid": UserBeardIconSolidSharpDuotone,
    "thin": UserBeardIconThinSharpDuotone,
  },
};

export const UserBeardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
