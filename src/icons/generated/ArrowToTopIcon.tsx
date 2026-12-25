import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowToTopIconLight as ArrowToTopIconLightClassic, ArrowToTopIconRegular as ArrowToTopIconRegularClassic, ArrowToTopIconSolid as ArrowToTopIconSolidClassic, ArrowToTopIconThin as ArrowToTopIconThinClassic } from "../static/classic/a.js";
import { ArrowToTopIconDefault as ArrowToTopIconDefaultDuotone, ArrowToTopIconLight as ArrowToTopIconLightDuotone, ArrowToTopIconRegular as ArrowToTopIconRegularDuotone, ArrowToTopIconThin as ArrowToTopIconThinDuotone } from "../static/duotone/a.js";
import { ArrowToTopIconLight as ArrowToTopIconLightSharp, ArrowToTopIconRegular as ArrowToTopIconRegularSharp, ArrowToTopIconSolid as ArrowToTopIconSolidSharp, ArrowToTopIconThin as ArrowToTopIconThinSharp } from "../static/sharp/a.js";
import { ArrowToTopIconLight as ArrowToTopIconLightSharpDuotone, ArrowToTopIconRegular as ArrowToTopIconRegularSharpDuotone, ArrowToTopIconSolid as ArrowToTopIconSolidSharpDuotone, ArrowToTopIconThin as ArrowToTopIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowToTopIconLightClassic,
    "regular": ArrowToTopIconRegularClassic,
    "solid": ArrowToTopIconSolidClassic,
    "thin": ArrowToTopIconThinClassic,
  },
  "duotone": {
    "default": ArrowToTopIconDefaultDuotone,
    "light": ArrowToTopIconLightDuotone,
    "regular": ArrowToTopIconRegularDuotone,
    "thin": ArrowToTopIconThinDuotone,
  },
  "sharp": {
    "light": ArrowToTopIconLightSharp,
    "regular": ArrowToTopIconRegularSharp,
    "solid": ArrowToTopIconSolidSharp,
    "thin": ArrowToTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowToTopIconLightSharpDuotone,
    "regular": ArrowToTopIconRegularSharpDuotone,
    "solid": ArrowToTopIconSolidSharpDuotone,
    "thin": ArrowToTopIconThinSharpDuotone,
  },
};

export const ArrowToTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
