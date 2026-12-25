import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletPaperSlashIconLight as ToiletPaperSlashIconLightClassic, ToiletPaperSlashIconRegular as ToiletPaperSlashIconRegularClassic, ToiletPaperSlashIconSolid as ToiletPaperSlashIconSolidClassic, ToiletPaperSlashIconThin as ToiletPaperSlashIconThinClassic } from "../static/classic/t.js";
import { ToiletPaperSlashIconDefault as ToiletPaperSlashIconDefaultDuotone, ToiletPaperSlashIconLight as ToiletPaperSlashIconLightDuotone, ToiletPaperSlashIconRegular as ToiletPaperSlashIconRegularDuotone, ToiletPaperSlashIconThin as ToiletPaperSlashIconThinDuotone } from "../static/duotone/t.js";
import { ToiletPaperSlashIconLight as ToiletPaperSlashIconLightSharp, ToiletPaperSlashIconRegular as ToiletPaperSlashIconRegularSharp, ToiletPaperSlashIconSolid as ToiletPaperSlashIconSolidSharp, ToiletPaperSlashIconThin as ToiletPaperSlashIconThinSharp } from "../static/sharp/t.js";
import { ToiletPaperSlashIconLight as ToiletPaperSlashIconLightSharpDuotone, ToiletPaperSlashIconRegular as ToiletPaperSlashIconRegularSharpDuotone, ToiletPaperSlashIconSolid as ToiletPaperSlashIconSolidSharpDuotone, ToiletPaperSlashIconThin as ToiletPaperSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletPaperSlashIconLightClassic,
    "regular": ToiletPaperSlashIconRegularClassic,
    "solid": ToiletPaperSlashIconSolidClassic,
    "thin": ToiletPaperSlashIconThinClassic,
  },
  "duotone": {
    "default": ToiletPaperSlashIconDefaultDuotone,
    "light": ToiletPaperSlashIconLightDuotone,
    "regular": ToiletPaperSlashIconRegularDuotone,
    "thin": ToiletPaperSlashIconThinDuotone,
  },
  "sharp": {
    "light": ToiletPaperSlashIconLightSharp,
    "regular": ToiletPaperSlashIconRegularSharp,
    "solid": ToiletPaperSlashIconSolidSharp,
    "thin": ToiletPaperSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletPaperSlashIconLightSharpDuotone,
    "regular": ToiletPaperSlashIconRegularSharpDuotone,
    "solid": ToiletPaperSlashIconSolidSharpDuotone,
    "thin": ToiletPaperSlashIconThinSharpDuotone,
  },
};

export const ToiletPaperSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
