import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClothesHangerIconLight as ClothesHangerIconLightClassic, ClothesHangerIconRegular as ClothesHangerIconRegularClassic, ClothesHangerIconSolid as ClothesHangerIconSolidClassic, ClothesHangerIconThin as ClothesHangerIconThinClassic } from "../static/classic/c.js";
import { ClothesHangerIconDefault as ClothesHangerIconDefaultDuotone, ClothesHangerIconLight as ClothesHangerIconLightDuotone, ClothesHangerIconRegular as ClothesHangerIconRegularDuotone, ClothesHangerIconThin as ClothesHangerIconThinDuotone } from "../static/duotone/c.js";
import { ClothesHangerIconLight as ClothesHangerIconLightSharp, ClothesHangerIconRegular as ClothesHangerIconRegularSharp, ClothesHangerIconSolid as ClothesHangerIconSolidSharp, ClothesHangerIconThin as ClothesHangerIconThinSharp } from "../static/sharp/c.js";
import { ClothesHangerIconLight as ClothesHangerIconLightSharpDuotone, ClothesHangerIconRegular as ClothesHangerIconRegularSharpDuotone, ClothesHangerIconSolid as ClothesHangerIconSolidSharpDuotone, ClothesHangerIconThin as ClothesHangerIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClothesHangerIconLightClassic,
    "regular": ClothesHangerIconRegularClassic,
    "solid": ClothesHangerIconSolidClassic,
    "thin": ClothesHangerIconThinClassic,
  },
  "duotone": {
    "default": ClothesHangerIconDefaultDuotone,
    "light": ClothesHangerIconLightDuotone,
    "regular": ClothesHangerIconRegularDuotone,
    "thin": ClothesHangerIconThinDuotone,
  },
  "sharp": {
    "light": ClothesHangerIconLightSharp,
    "regular": ClothesHangerIconRegularSharp,
    "solid": ClothesHangerIconSolidSharp,
    "thin": ClothesHangerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClothesHangerIconLightSharpDuotone,
    "regular": ClothesHangerIconRegularSharpDuotone,
    "solid": ClothesHangerIconSolidSharpDuotone,
    "thin": ClothesHangerIconThinSharpDuotone,
  },
};

export const ClothesHangerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
