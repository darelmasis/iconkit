import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsClappingIconLight as HandsClappingIconLightClassic, HandsClappingIconRegular as HandsClappingIconRegularClassic, HandsClappingIconSolid as HandsClappingIconSolidClassic, HandsClappingIconThin as HandsClappingIconThinClassic } from "../static/classic/h.js";
import { HandsClappingIconDefault as HandsClappingIconDefaultDuotone, HandsClappingIconLight as HandsClappingIconLightDuotone, HandsClappingIconRegular as HandsClappingIconRegularDuotone, HandsClappingIconThin as HandsClappingIconThinDuotone } from "../static/duotone/h.js";
import { HandsClappingIconLight as HandsClappingIconLightSharp, HandsClappingIconRegular as HandsClappingIconRegularSharp, HandsClappingIconSolid as HandsClappingIconSolidSharp, HandsClappingIconThin as HandsClappingIconThinSharp } from "../static/sharp/h.js";
import { HandsClappingIconLight as HandsClappingIconLightSharpDuotone, HandsClappingIconRegular as HandsClappingIconRegularSharpDuotone, HandsClappingIconSolid as HandsClappingIconSolidSharpDuotone, HandsClappingIconThin as HandsClappingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsClappingIconLightClassic,
    "regular": HandsClappingIconRegularClassic,
    "solid": HandsClappingIconSolidClassic,
    "thin": HandsClappingIconThinClassic,
  },
  "duotone": {
    "default": HandsClappingIconDefaultDuotone,
    "light": HandsClappingIconLightDuotone,
    "regular": HandsClappingIconRegularDuotone,
    "thin": HandsClappingIconThinDuotone,
  },
  "sharp": {
    "light": HandsClappingIconLightSharp,
    "regular": HandsClappingIconRegularSharp,
    "solid": HandsClappingIconSolidSharp,
    "thin": HandsClappingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsClappingIconLightSharpDuotone,
    "regular": HandsClappingIconRegularSharpDuotone,
    "solid": HandsClappingIconSolidSharpDuotone,
    "thin": HandsClappingIconThinSharpDuotone,
  },
};

export const HandsClappingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
