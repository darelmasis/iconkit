import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowArcheryIconLight as ArrowArcheryIconLightClassic, ArrowArcheryIconRegular as ArrowArcheryIconRegularClassic, ArrowArcheryIconSolid as ArrowArcheryIconSolidClassic, ArrowArcheryIconThin as ArrowArcheryIconThinClassic } from "../static/classic/a.js";
import { ArrowArcheryIconDefault as ArrowArcheryIconDefaultDuotone, ArrowArcheryIconLight as ArrowArcheryIconLightDuotone, ArrowArcheryIconRegular as ArrowArcheryIconRegularDuotone, ArrowArcheryIconThin as ArrowArcheryIconThinDuotone } from "../static/duotone/a.js";
import { ArrowArcheryIconLight as ArrowArcheryIconLightSharp, ArrowArcheryIconRegular as ArrowArcheryIconRegularSharp, ArrowArcheryIconSolid as ArrowArcheryIconSolidSharp, ArrowArcheryIconThin as ArrowArcheryIconThinSharp } from "../static/sharp/a.js";
import { ArrowArcheryIconLight as ArrowArcheryIconLightSharpDuotone, ArrowArcheryIconRegular as ArrowArcheryIconRegularSharpDuotone, ArrowArcheryIconSolid as ArrowArcheryIconSolidSharpDuotone, ArrowArcheryIconThin as ArrowArcheryIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowArcheryIconLightClassic,
    "regular": ArrowArcheryIconRegularClassic,
    "solid": ArrowArcheryIconSolidClassic,
    "thin": ArrowArcheryIconThinClassic,
  },
  "duotone": {
    "default": ArrowArcheryIconDefaultDuotone,
    "light": ArrowArcheryIconLightDuotone,
    "regular": ArrowArcheryIconRegularDuotone,
    "thin": ArrowArcheryIconThinDuotone,
  },
  "sharp": {
    "light": ArrowArcheryIconLightSharp,
    "regular": ArrowArcheryIconRegularSharp,
    "solid": ArrowArcheryIconSolidSharp,
    "thin": ArrowArcheryIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowArcheryIconLightSharpDuotone,
    "regular": ArrowArcheryIconRegularSharpDuotone,
    "solid": ArrowArcheryIconSolidSharpDuotone,
    "thin": ArrowArcheryIconThinSharpDuotone,
  },
};

export const ArrowArcheryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
