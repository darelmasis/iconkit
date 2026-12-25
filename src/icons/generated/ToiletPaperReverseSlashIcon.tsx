import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPaperReverseSlashIconLight as ToiletPaperReverseSlashIconLightClassic, ToiletPaperReverseSlashIconRegular as ToiletPaperReverseSlashIconRegularClassic, ToiletPaperReverseSlashIconSolid as ToiletPaperReverseSlashIconSolidClassic, ToiletPaperReverseSlashIconThin as ToiletPaperReverseSlashIconThinClassic } from "../static/classic/t.js";
import { ToiletPaperReverseSlashIconDefault as ToiletPaperReverseSlashIconDefaultDuotone, ToiletPaperReverseSlashIconLight as ToiletPaperReverseSlashIconLightDuotone, ToiletPaperReverseSlashIconRegular as ToiletPaperReverseSlashIconRegularDuotone, ToiletPaperReverseSlashIconThin as ToiletPaperReverseSlashIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPaperReverseSlashIconLight as ToiletPaperReverseSlashIconLightSharp, ToiletPaperReverseSlashIconRegular as ToiletPaperReverseSlashIconRegularSharp, ToiletPaperReverseSlashIconSolid as ToiletPaperReverseSlashIconSolidSharp, ToiletPaperReverseSlashIconThin as ToiletPaperReverseSlashIconThinSharp } from "../static/sharp/t.js";
import { ToiletPaperReverseSlashIconLight as ToiletPaperReverseSlashIconLightSharpDuotone, ToiletPaperReverseSlashIconRegular as ToiletPaperReverseSlashIconRegularSharpDuotone, ToiletPaperReverseSlashIconSolid as ToiletPaperReverseSlashIconSolidSharpDuotone, ToiletPaperReverseSlashIconThin as ToiletPaperReverseSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPaperReverseSlashIconLightClassic,
    "regular": ToiletPaperReverseSlashIconRegularClassic,
    "solid": ToiletPaperReverseSlashIconSolidClassic,
    "thin": ToiletPaperReverseSlashIconThinClassic,
  },
  "duotone": {
    "default": ToiletPaperReverseSlashIconDefaultDuotone,
    "light": ToiletPaperReverseSlashIconLightDuotone,
    "regular": ToiletPaperReverseSlashIconRegularDuotone,
    "thin": ToiletPaperReverseSlashIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPaperReverseSlashIconLightSharp,
    "regular": ToiletPaperReverseSlashIconRegularSharp,
    "solid": ToiletPaperReverseSlashIconSolidSharp,
    "thin": ToiletPaperReverseSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPaperReverseSlashIconLightSharpDuotone,
    "regular": ToiletPaperReverseSlashIconRegularSharpDuotone,
    "solid": ToiletPaperReverseSlashIconSolidSharpDuotone,
    "thin": ToiletPaperReverseSlashIconThinSharpDuotone,
  },
};

export const ToiletPaperReverseSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
