import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPaperBlankUnderIconLight as ToiletPaperBlankUnderIconLightClassic, ToiletPaperBlankUnderIconRegular as ToiletPaperBlankUnderIconRegularClassic, ToiletPaperBlankUnderIconSolid as ToiletPaperBlankUnderIconSolidClassic, ToiletPaperBlankUnderIconThin as ToiletPaperBlankUnderIconThinClassic } from "../static/classic/t.js";
import { ToiletPaperBlankUnderIconDefault as ToiletPaperBlankUnderIconDefaultDuotone, ToiletPaperBlankUnderIconLight as ToiletPaperBlankUnderIconLightDuotone, ToiletPaperBlankUnderIconRegular as ToiletPaperBlankUnderIconRegularDuotone, ToiletPaperBlankUnderIconThin as ToiletPaperBlankUnderIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPaperBlankUnderIconLight as ToiletPaperBlankUnderIconLightSharp, ToiletPaperBlankUnderIconRegular as ToiletPaperBlankUnderIconRegularSharp, ToiletPaperBlankUnderIconSolid as ToiletPaperBlankUnderIconSolidSharp, ToiletPaperBlankUnderIconThin as ToiletPaperBlankUnderIconThinSharp } from "../static/sharp/t.js";
import { ToiletPaperBlankUnderIconLight as ToiletPaperBlankUnderIconLightSharpDuotone, ToiletPaperBlankUnderIconRegular as ToiletPaperBlankUnderIconRegularSharpDuotone, ToiletPaperBlankUnderIconSolid as ToiletPaperBlankUnderIconSolidSharpDuotone, ToiletPaperBlankUnderIconThin as ToiletPaperBlankUnderIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPaperBlankUnderIconLightClassic,
    "regular": ToiletPaperBlankUnderIconRegularClassic,
    "solid": ToiletPaperBlankUnderIconSolidClassic,
    "thin": ToiletPaperBlankUnderIconThinClassic,
  },
  "duotone": {
    "default": ToiletPaperBlankUnderIconDefaultDuotone,
    "light": ToiletPaperBlankUnderIconLightDuotone,
    "regular": ToiletPaperBlankUnderIconRegularDuotone,
    "thin": ToiletPaperBlankUnderIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPaperBlankUnderIconLightSharp,
    "regular": ToiletPaperBlankUnderIconRegularSharp,
    "solid": ToiletPaperBlankUnderIconSolidSharp,
    "thin": ToiletPaperBlankUnderIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPaperBlankUnderIconLightSharpDuotone,
    "regular": ToiletPaperBlankUnderIconRegularSharpDuotone,
    "solid": ToiletPaperBlankUnderIconSolidSharpDuotone,
    "thin": ToiletPaperBlankUnderIconThinSharpDuotone,
  },
};

export const ToiletPaperBlankUnderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
