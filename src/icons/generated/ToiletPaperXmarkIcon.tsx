import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPaperXmarkIconLight as ToiletPaperXmarkIconLightClassic, ToiletPaperXmarkIconRegular as ToiletPaperXmarkIconRegularClassic, ToiletPaperXmarkIconSolid as ToiletPaperXmarkIconSolidClassic, ToiletPaperXmarkIconThin as ToiletPaperXmarkIconThinClassic } from "../static/classic/t.js";
import { ToiletPaperXmarkIconDefault as ToiletPaperXmarkIconDefaultDuotone, ToiletPaperXmarkIconLight as ToiletPaperXmarkIconLightDuotone, ToiletPaperXmarkIconRegular as ToiletPaperXmarkIconRegularDuotone, ToiletPaperXmarkIconThin as ToiletPaperXmarkIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPaperXmarkIconLight as ToiletPaperXmarkIconLightSharp, ToiletPaperXmarkIconRegular as ToiletPaperXmarkIconRegularSharp, ToiletPaperXmarkIconSolid as ToiletPaperXmarkIconSolidSharp, ToiletPaperXmarkIconThin as ToiletPaperXmarkIconThinSharp } from "../static/sharp/t.js";
import { ToiletPaperXmarkIconLight as ToiletPaperXmarkIconLightSharpDuotone, ToiletPaperXmarkIconRegular as ToiletPaperXmarkIconRegularSharpDuotone, ToiletPaperXmarkIconSolid as ToiletPaperXmarkIconSolidSharpDuotone, ToiletPaperXmarkIconThin as ToiletPaperXmarkIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPaperXmarkIconLightClassic,
    "regular": ToiletPaperXmarkIconRegularClassic,
    "solid": ToiletPaperXmarkIconSolidClassic,
    "thin": ToiletPaperXmarkIconThinClassic,
  },
  "duotone": {
    "default": ToiletPaperXmarkIconDefaultDuotone,
    "light": ToiletPaperXmarkIconLightDuotone,
    "regular": ToiletPaperXmarkIconRegularDuotone,
    "thin": ToiletPaperXmarkIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPaperXmarkIconLightSharp,
    "regular": ToiletPaperXmarkIconRegularSharp,
    "solid": ToiletPaperXmarkIconSolidSharp,
    "thin": ToiletPaperXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPaperXmarkIconLightSharpDuotone,
    "regular": ToiletPaperXmarkIconRegularSharpDuotone,
    "solid": ToiletPaperXmarkIconSolidSharpDuotone,
    "thin": ToiletPaperXmarkIconThinSharpDuotone,
  },
};

export const ToiletPaperXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
