import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DragonIconLight as DragonIconLightClassic, DragonIconRegular as DragonIconRegularClassic, DragonIconSolid as DragonIconSolidClassic, DragonIconThin as DragonIconThinClassic } from "../static/classic/d.js";
import { DragonIconDefault as DragonIconDefaultDuotone, DragonIconLight as DragonIconLightDuotone, DragonIconRegular as DragonIconRegularDuotone, DragonIconThin as DragonIconThinDuotone } from "../static/duotone/d.js";
import { DragonIconLight as DragonIconLightSharp, DragonIconRegular as DragonIconRegularSharp, DragonIconSolid as DragonIconSolidSharp, DragonIconThin as DragonIconThinSharp } from "../static/sharp/d.js";
import { DragonIconLight as DragonIconLightSharpDuotone, DragonIconRegular as DragonIconRegularSharpDuotone, DragonIconSolid as DragonIconSolidSharpDuotone, DragonIconThin as DragonIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DragonIconLightClassic,
    "regular": DragonIconRegularClassic,
    "solid": DragonIconSolidClassic,
    "thin": DragonIconThinClassic,
  },
  "duotone": {
    "default": DragonIconDefaultDuotone,
    "light": DragonIconLightDuotone,
    "regular": DragonIconRegularDuotone,
    "thin": DragonIconThinDuotone,
  },
  "sharp": {
    "light": DragonIconLightSharp,
    "regular": DragonIconRegularSharp,
    "solid": DragonIconSolidSharp,
    "thin": DragonIconThinSharp,
  },
  "sharp-duotone": {
    "light": DragonIconLightSharpDuotone,
    "regular": DragonIconRegularSharpDuotone,
    "solid": DragonIconSolidSharpDuotone,
    "thin": DragonIconThinSharpDuotone,
  },
};

export const DragonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
