import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersCogIconLight as UsersCogIconLightClassic, UsersCogIconRegular as UsersCogIconRegularClassic, UsersCogIconSolid as UsersCogIconSolidClassic, UsersCogIconThin as UsersCogIconThinClassic } from "../static/classic/u.js";
import { UsersCogIconDefault as UsersCogIconDefaultDuotone, UsersCogIconLight as UsersCogIconLightDuotone, UsersCogIconRegular as UsersCogIconRegularDuotone, UsersCogIconThin as UsersCogIconThinDuotone } from "../static/duotone/u.js";
import { UsersCogIconLight as UsersCogIconLightSharp, UsersCogIconRegular as UsersCogIconRegularSharp, UsersCogIconSolid as UsersCogIconSolidSharp, UsersCogIconThin as UsersCogIconThinSharp } from "../static/sharp/u.js";
import { UsersCogIconLight as UsersCogIconLightSharpDuotone, UsersCogIconRegular as UsersCogIconRegularSharpDuotone, UsersCogIconSolid as UsersCogIconSolidSharpDuotone, UsersCogIconThin as UsersCogIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersCogIconLightClassic,
    "regular": UsersCogIconRegularClassic,
    "solid": UsersCogIconSolidClassic,
    "thin": UsersCogIconThinClassic,
  },
  "duotone": {
    "default": UsersCogIconDefaultDuotone,
    "light": UsersCogIconLightDuotone,
    "regular": UsersCogIconRegularDuotone,
    "thin": UsersCogIconThinDuotone,
  },
  "sharp": {
    "light": UsersCogIconLightSharp,
    "regular": UsersCogIconRegularSharp,
    "solid": UsersCogIconSolidSharp,
    "thin": UsersCogIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersCogIconLightSharpDuotone,
    "regular": UsersCogIconRegularSharpDuotone,
    "solid": UsersCogIconSolidSharpDuotone,
    "thin": UsersCogIconThinSharpDuotone,
  },
};

export const UsersCogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
