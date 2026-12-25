import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPaperIconLight as ToiletPaperIconLightClassic, ToiletPaperIconRegular as ToiletPaperIconRegularClassic, ToiletPaperIconSolid as ToiletPaperIconSolidClassic, ToiletPaperIconThin as ToiletPaperIconThinClassic } from "../static/classic/t.js";
import { ToiletPaperIconDefault as ToiletPaperIconDefaultDuotone, ToiletPaperIconLight as ToiletPaperIconLightDuotone, ToiletPaperIconRegular as ToiletPaperIconRegularDuotone, ToiletPaperIconThin as ToiletPaperIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPaperIconLight as ToiletPaperIconLightSharp, ToiletPaperIconRegular as ToiletPaperIconRegularSharp, ToiletPaperIconSolid as ToiletPaperIconSolidSharp, ToiletPaperIconThin as ToiletPaperIconThinSharp } from "../static/sharp/t.js";
import { ToiletPaperIconLight as ToiletPaperIconLightSharpDuotone, ToiletPaperIconRegular as ToiletPaperIconRegularSharpDuotone, ToiletPaperIconSolid as ToiletPaperIconSolidSharpDuotone, ToiletPaperIconThin as ToiletPaperIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPaperIconLightClassic,
    "regular": ToiletPaperIconRegularClassic,
    "solid": ToiletPaperIconSolidClassic,
    "thin": ToiletPaperIconThinClassic,
  },
  "duotone": {
    "default": ToiletPaperIconDefaultDuotone,
    "light": ToiletPaperIconLightDuotone,
    "regular": ToiletPaperIconRegularDuotone,
    "thin": ToiletPaperIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPaperIconLightSharp,
    "regular": ToiletPaperIconRegularSharp,
    "solid": ToiletPaperIconSolidSharp,
    "thin": ToiletPaperIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPaperIconLightSharpDuotone,
    "regular": ToiletPaperIconRegularSharpDuotone,
    "solid": ToiletPaperIconSolidSharpDuotone,
    "thin": ToiletPaperIconThinSharpDuotone,
  },
};

export const ToiletPaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
