import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserConstructionIconLight as UserConstructionIconLightClassic, UserConstructionIconRegular as UserConstructionIconRegularClassic, UserConstructionIconSolid as UserConstructionIconSolidClassic, UserConstructionIconThin as UserConstructionIconThinClassic } from "../static/classic/u.js";
import { UserConstructionIconDefault as UserConstructionIconDefaultDuotone, UserConstructionIconLight as UserConstructionIconLightDuotone, UserConstructionIconRegular as UserConstructionIconRegularDuotone, UserConstructionIconThin as UserConstructionIconThinDuotone } from "../static/duotone/u.js";
import { UserConstructionIconLight as UserConstructionIconLightSharp, UserConstructionIconRegular as UserConstructionIconRegularSharp, UserConstructionIconSolid as UserConstructionIconSolidSharp, UserConstructionIconThin as UserConstructionIconThinSharp } from "../static/sharp/u.js";
import { UserConstructionIconLight as UserConstructionIconLightSharpDuotone, UserConstructionIconRegular as UserConstructionIconRegularSharpDuotone, UserConstructionIconSolid as UserConstructionIconSolidSharpDuotone, UserConstructionIconThin as UserConstructionIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserConstructionIconLightClassic,
    "regular": UserConstructionIconRegularClassic,
    "solid": UserConstructionIconSolidClassic,
    "thin": UserConstructionIconThinClassic,
  },
  "duotone": {
    "default": UserConstructionIconDefaultDuotone,
    "light": UserConstructionIconLightDuotone,
    "regular": UserConstructionIconRegularDuotone,
    "thin": UserConstructionIconThinDuotone,
  },
  "sharp": {
    "light": UserConstructionIconLightSharp,
    "regular": UserConstructionIconRegularSharp,
    "solid": UserConstructionIconSolidSharp,
    "thin": UserConstructionIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserConstructionIconLightSharpDuotone,
    "regular": UserConstructionIconRegularSharpDuotone,
    "solid": UserConstructionIconSolidSharpDuotone,
    "thin": UserConstructionIconThinSharpDuotone,
  },
};

export const UserConstructionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
