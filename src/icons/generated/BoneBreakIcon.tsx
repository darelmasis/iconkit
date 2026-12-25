import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoneBreakIconLight as BoneBreakIconLightClassic, BoneBreakIconRegular as BoneBreakIconRegularClassic, BoneBreakIconSolid as BoneBreakIconSolidClassic, BoneBreakIconThin as BoneBreakIconThinClassic } from "../static/classic/b.js";
import { BoneBreakIconDefault as BoneBreakIconDefaultDuotone, BoneBreakIconLight as BoneBreakIconLightDuotone, BoneBreakIconRegular as BoneBreakIconRegularDuotone, BoneBreakIconThin as BoneBreakIconThinDuotone } from "../static/duotone/b.js";
import { BoneBreakIconLight as BoneBreakIconLightSharp, BoneBreakIconRegular as BoneBreakIconRegularSharp, BoneBreakIconSolid as BoneBreakIconSolidSharp, BoneBreakIconThin as BoneBreakIconThinSharp } from "../static/sharp/b.js";
import { BoneBreakIconLight as BoneBreakIconLightSharpDuotone, BoneBreakIconRegular as BoneBreakIconRegularSharpDuotone, BoneBreakIconSolid as BoneBreakIconSolidSharpDuotone, BoneBreakIconThin as BoneBreakIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoneBreakIconLightClassic,
    "regular": BoneBreakIconRegularClassic,
    "solid": BoneBreakIconSolidClassic,
    "thin": BoneBreakIconThinClassic,
  },
  "duotone": {
    "default": BoneBreakIconDefaultDuotone,
    "light": BoneBreakIconLightDuotone,
    "regular": BoneBreakIconRegularDuotone,
    "thin": BoneBreakIconThinDuotone,
  },
  "sharp": {
    "light": BoneBreakIconLightSharp,
    "regular": BoneBreakIconRegularSharp,
    "solid": BoneBreakIconSolidSharp,
    "thin": BoneBreakIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoneBreakIconLightSharpDuotone,
    "regular": BoneBreakIconRegularSharpDuotone,
    "solid": BoneBreakIconSolidSharpDuotone,
    "thin": BoneBreakIconThinSharpDuotone,
  },
};

export const BoneBreakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
