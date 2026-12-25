import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StaplerIconLight as StaplerIconLightClassic, StaplerIconRegular as StaplerIconRegularClassic, StaplerIconSolid as StaplerIconSolidClassic, StaplerIconThin as StaplerIconThinClassic } from "../static/classic/s.js";
import { StaplerIconDefault as StaplerIconDefaultDuotone, StaplerIconLight as StaplerIconLightDuotone, StaplerIconRegular as StaplerIconRegularDuotone, StaplerIconThin as StaplerIconThinDuotone } from "../static/duotone/s.js";
import { StaplerIconLight as StaplerIconLightSharp, StaplerIconRegular as StaplerIconRegularSharp, StaplerIconSolid as StaplerIconSolidSharp, StaplerIconThin as StaplerIconThinSharp } from "../static/sharp/s.js";
import { StaplerIconLight as StaplerIconLightSharpDuotone, StaplerIconRegular as StaplerIconRegularSharpDuotone, StaplerIconSolid as StaplerIconSolidSharpDuotone, StaplerIconThin as StaplerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StaplerIconLightClassic,
    "regular": StaplerIconRegularClassic,
    "solid": StaplerIconSolidClassic,
    "thin": StaplerIconThinClassic,
  },
  "duotone": {
    "default": StaplerIconDefaultDuotone,
    "light": StaplerIconLightDuotone,
    "regular": StaplerIconRegularDuotone,
    "thin": StaplerIconThinDuotone,
  },
  "sharp": {
    "light": StaplerIconLightSharp,
    "regular": StaplerIconRegularSharp,
    "solid": StaplerIconSolidSharp,
    "thin": StaplerIconThinSharp,
  },
  "sharp-duotone": {
    "light": StaplerIconLightSharpDuotone,
    "regular": StaplerIconRegularSharpDuotone,
    "solid": StaplerIconSolidSharpDuotone,
    "thin": StaplerIconThinSharpDuotone,
  },
};

export const StaplerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
