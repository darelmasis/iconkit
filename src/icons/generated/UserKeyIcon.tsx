import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserKeyIconLight as UserKeyIconLightClassic, UserKeyIconRegular as UserKeyIconRegularClassic, UserKeyIconSolid as UserKeyIconSolidClassic, UserKeyIconThin as UserKeyIconThinClassic } from "../static/classic/u.js";
import { UserKeyIconDefault as UserKeyIconDefaultDuotone, UserKeyIconLight as UserKeyIconLightDuotone, UserKeyIconRegular as UserKeyIconRegularDuotone, UserKeyIconThin as UserKeyIconThinDuotone } from "../static/duotone/u.js";
import { UserKeyIconLight as UserKeyIconLightSharp, UserKeyIconRegular as UserKeyIconRegularSharp, UserKeyIconSolid as UserKeyIconSolidSharp, UserKeyIconThin as UserKeyIconThinSharp } from "../static/sharp/u.js";
import { UserKeyIconLight as UserKeyIconLightSharpDuotone, UserKeyIconRegular as UserKeyIconRegularSharpDuotone, UserKeyIconSolid as UserKeyIconSolidSharpDuotone, UserKeyIconThin as UserKeyIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserKeyIconLightClassic,
    "regular": UserKeyIconRegularClassic,
    "solid": UserKeyIconSolidClassic,
    "thin": UserKeyIconThinClassic,
  },
  "duotone": {
    "default": UserKeyIconDefaultDuotone,
    "light": UserKeyIconLightDuotone,
    "regular": UserKeyIconRegularDuotone,
    "thin": UserKeyIconThinDuotone,
  },
  "sharp": {
    "light": UserKeyIconLightSharp,
    "regular": UserKeyIconRegularSharp,
    "solid": UserKeyIconSolidSharp,
    "thin": UserKeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserKeyIconLightSharpDuotone,
    "regular": UserKeyIconRegularSharpDuotone,
    "solid": UserKeyIconSolidSharpDuotone,
    "thin": UserKeyIconThinSharpDuotone,
  },
};

export const UserKeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
