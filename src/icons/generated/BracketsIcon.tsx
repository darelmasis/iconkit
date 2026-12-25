import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketsIconLight as BracketsIconLightClassic, BracketsIconRegular as BracketsIconRegularClassic, BracketsIconSolid as BracketsIconSolidClassic, BracketsIconThin as BracketsIconThinClassic } from "../static/classic/b.js";
import { BracketsIconDefault as BracketsIconDefaultDuotone, BracketsIconLight as BracketsIconLightDuotone, BracketsIconRegular as BracketsIconRegularDuotone, BracketsIconThin as BracketsIconThinDuotone } from "../static/duotone/b.js";
import { BracketsIconLight as BracketsIconLightSharp, BracketsIconRegular as BracketsIconRegularSharp, BracketsIconSolid as BracketsIconSolidSharp, BracketsIconThin as BracketsIconThinSharp } from "../static/sharp/b.js";
import { BracketsIconLight as BracketsIconLightSharpDuotone, BracketsIconRegular as BracketsIconRegularSharpDuotone, BracketsIconSolid as BracketsIconSolidSharpDuotone, BracketsIconThin as BracketsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketsIconLightClassic,
    "regular": BracketsIconRegularClassic,
    "solid": BracketsIconSolidClassic,
    "thin": BracketsIconThinClassic,
  },
  "duotone": {
    "default": BracketsIconDefaultDuotone,
    "light": BracketsIconLightDuotone,
    "regular": BracketsIconRegularDuotone,
    "thin": BracketsIconThinDuotone,
  },
  "sharp": {
    "light": BracketsIconLightSharp,
    "regular": BracketsIconRegularSharp,
    "solid": BracketsIconSolidSharp,
    "thin": BracketsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketsIconLightSharpDuotone,
    "regular": BracketsIconRegularSharpDuotone,
    "solid": BracketsIconSolidSharpDuotone,
    "thin": BracketsIconThinSharpDuotone,
  },
};

export const BracketsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
