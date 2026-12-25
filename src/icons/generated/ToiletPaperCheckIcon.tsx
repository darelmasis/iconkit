import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPaperCheckIconLight as ToiletPaperCheckIconLightClassic, ToiletPaperCheckIconRegular as ToiletPaperCheckIconRegularClassic, ToiletPaperCheckIconSolid as ToiletPaperCheckIconSolidClassic, ToiletPaperCheckIconThin as ToiletPaperCheckIconThinClassic } from "../static/classic/t.js";
import { ToiletPaperCheckIconDefault as ToiletPaperCheckIconDefaultDuotone, ToiletPaperCheckIconLight as ToiletPaperCheckIconLightDuotone, ToiletPaperCheckIconRegular as ToiletPaperCheckIconRegularDuotone, ToiletPaperCheckIconThin as ToiletPaperCheckIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPaperCheckIconLight as ToiletPaperCheckIconLightSharp, ToiletPaperCheckIconRegular as ToiletPaperCheckIconRegularSharp, ToiletPaperCheckIconSolid as ToiletPaperCheckIconSolidSharp, ToiletPaperCheckIconThin as ToiletPaperCheckIconThinSharp } from "../static/sharp/t.js";
import { ToiletPaperCheckIconLight as ToiletPaperCheckIconLightSharpDuotone, ToiletPaperCheckIconRegular as ToiletPaperCheckIconRegularSharpDuotone, ToiletPaperCheckIconSolid as ToiletPaperCheckIconSolidSharpDuotone, ToiletPaperCheckIconThin as ToiletPaperCheckIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPaperCheckIconLightClassic,
    "regular": ToiletPaperCheckIconRegularClassic,
    "solid": ToiletPaperCheckIconSolidClassic,
    "thin": ToiletPaperCheckIconThinClassic,
  },
  "duotone": {
    "default": ToiletPaperCheckIconDefaultDuotone,
    "light": ToiletPaperCheckIconLightDuotone,
    "regular": ToiletPaperCheckIconRegularDuotone,
    "thin": ToiletPaperCheckIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPaperCheckIconLightSharp,
    "regular": ToiletPaperCheckIconRegularSharp,
    "solid": ToiletPaperCheckIconSolidSharp,
    "thin": ToiletPaperCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPaperCheckIconLightSharpDuotone,
    "regular": ToiletPaperCheckIconRegularSharpDuotone,
    "solid": ToiletPaperCheckIconSolidSharpDuotone,
    "thin": ToiletPaperCheckIconThinSharpDuotone,
  },
};

export const ToiletPaperCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
