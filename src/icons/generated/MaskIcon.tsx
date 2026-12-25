import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MaskIconLight as MaskIconLightClassic, MaskIconRegular as MaskIconRegularClassic, MaskIconSolid as MaskIconSolidClassic, MaskIconThin as MaskIconThinClassic } from "../static/classic/m.js";
import { MaskIconDefault as MaskIconDefaultDuotone, MaskIconLight as MaskIconLightDuotone, MaskIconRegular as MaskIconRegularDuotone, MaskIconThin as MaskIconThinDuotone } from "../static/duotone/m.js";
import { MaskIconLight as MaskIconLightSharp, MaskIconRegular as MaskIconRegularSharp, MaskIconSolid as MaskIconSolidSharp, MaskIconThin as MaskIconThinSharp } from "../static/sharp/m.js";
import { MaskIconLight as MaskIconLightSharpDuotone, MaskIconRegular as MaskIconRegularSharpDuotone, MaskIconSolid as MaskIconSolidSharpDuotone, MaskIconThin as MaskIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MaskIconLightClassic,
    "regular": MaskIconRegularClassic,
    "solid": MaskIconSolidClassic,
    "thin": MaskIconThinClassic,
  },
  "duotone": {
    "default": MaskIconDefaultDuotone,
    "light": MaskIconLightDuotone,
    "regular": MaskIconRegularDuotone,
    "thin": MaskIconThinDuotone,
  },
  "sharp": {
    "light": MaskIconLightSharp,
    "regular": MaskIconRegularSharp,
    "solid": MaskIconSolidSharp,
    "thin": MaskIconThinSharp,
  },
  "sharp-duotone": {
    "light": MaskIconLightSharpDuotone,
    "regular": MaskIconRegularSharpDuotone,
    "solid": MaskIconSolidSharpDuotone,
    "thin": MaskIconThinSharpDuotone,
  },
};

export const MaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
