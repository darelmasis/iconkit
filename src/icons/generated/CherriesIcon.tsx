import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CherriesIconLight as CherriesIconLightClassic, CherriesIconRegular as CherriesIconRegularClassic, CherriesIconSolid as CherriesIconSolidClassic, CherriesIconThin as CherriesIconThinClassic } from "../static/classic/c.js";
import { CherriesIconDefault as CherriesIconDefaultDuotone, CherriesIconLight as CherriesIconLightDuotone, CherriesIconRegular as CherriesIconRegularDuotone, CherriesIconThin as CherriesIconThinDuotone } from "../static/duotone/c.js";
import { CherriesIconLight as CherriesIconLightSharp, CherriesIconRegular as CherriesIconRegularSharp, CherriesIconSolid as CherriesIconSolidSharp, CherriesIconThin as CherriesIconThinSharp } from "../static/sharp/c.js";
import { CherriesIconLight as CherriesIconLightSharpDuotone, CherriesIconRegular as CherriesIconRegularSharpDuotone, CherriesIconSolid as CherriesIconSolidSharpDuotone, CherriesIconThin as CherriesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CherriesIconSolid as CherriesIconSolidVellum } from "../static/vellum/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CherriesIconLightClassic,
    "regular": CherriesIconRegularClassic,
    "solid": CherriesIconSolidClassic,
    "thin": CherriesIconThinClassic,
  },
  "duotone": {
    "default": CherriesIconDefaultDuotone,
    "light": CherriesIconLightDuotone,
    "regular": CherriesIconRegularDuotone,
    "thin": CherriesIconThinDuotone,
  },
  "sharp": {
    "light": CherriesIconLightSharp,
    "regular": CherriesIconRegularSharp,
    "solid": CherriesIconSolidSharp,
    "thin": CherriesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CherriesIconLightSharpDuotone,
    "regular": CherriesIconRegularSharpDuotone,
    "solid": CherriesIconSolidSharpDuotone,
    "thin": CherriesIconThinSharpDuotone,
  },
  "vellum": {
    "solid": CherriesIconSolidVellum,
  },
};

export const CherriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
