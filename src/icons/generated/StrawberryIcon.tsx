import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StrawberryIconLight as StrawberryIconLightClassic, StrawberryIconRegular as StrawberryIconRegularClassic, StrawberryIconSolid as StrawberryIconSolidClassic, StrawberryIconThin as StrawberryIconThinClassic } from "../static/classic/s.js";
import { StrawberryIconDefault as StrawberryIconDefaultDuotone, StrawberryIconLight as StrawberryIconLightDuotone, StrawberryIconRegular as StrawberryIconRegularDuotone, StrawberryIconThin as StrawberryIconThinDuotone } from "../static/duotone/s.js";
import { StrawberryIconLight as StrawberryIconLightSharp, StrawberryIconRegular as StrawberryIconRegularSharp, StrawberryIconSolid as StrawberryIconSolidSharp, StrawberryIconThin as StrawberryIconThinSharp } from "../static/sharp/s.js";
import { StrawberryIconLight as StrawberryIconLightSharpDuotone, StrawberryIconRegular as StrawberryIconRegularSharpDuotone, StrawberryIconSolid as StrawberryIconSolidSharpDuotone, StrawberryIconThin as StrawberryIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StrawberryIconSolid as StrawberryIconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StrawberryIconLightClassic,
    "regular": StrawberryIconRegularClassic,
    "solid": StrawberryIconSolidClassic,
    "thin": StrawberryIconThinClassic,
  },
  "duotone": {
    "default": StrawberryIconDefaultDuotone,
    "light": StrawberryIconLightDuotone,
    "regular": StrawberryIconRegularDuotone,
    "thin": StrawberryIconThinDuotone,
  },
  "sharp": {
    "light": StrawberryIconLightSharp,
    "regular": StrawberryIconRegularSharp,
    "solid": StrawberryIconSolidSharp,
    "thin": StrawberryIconThinSharp,
  },
  "sharp-duotone": {
    "light": StrawberryIconLightSharpDuotone,
    "regular": StrawberryIconRegularSharpDuotone,
    "solid": StrawberryIconSolidSharpDuotone,
    "thin": StrawberryIconThinSharpDuotone,
  },
  "vellum": {
    "solid": StrawberryIconSolidVellum,
  },
};

export const StrawberryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
