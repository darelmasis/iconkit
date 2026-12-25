import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaintbrushFineSlashIconLight as PaintbrushFineSlashIconLightClassic, PaintbrushFineSlashIconRegular as PaintbrushFineSlashIconRegularClassic, PaintbrushFineSlashIconSolid as PaintbrushFineSlashIconSolidClassic, PaintbrushFineSlashIconThin as PaintbrushFineSlashIconThinClassic } from "../static/classic/p.js";
import { PaintbrushFineSlashIconDefault as PaintbrushFineSlashIconDefaultDuotone, PaintbrushFineSlashIconLight as PaintbrushFineSlashIconLightDuotone, PaintbrushFineSlashIconRegular as PaintbrushFineSlashIconRegularDuotone, PaintbrushFineSlashIconThin as PaintbrushFineSlashIconThinDuotone } from "../static/duotone/p.js";
import { PaintbrushFineSlashIconLight as PaintbrushFineSlashIconLightSharp, PaintbrushFineSlashIconRegular as PaintbrushFineSlashIconRegularSharp, PaintbrushFineSlashIconSolid as PaintbrushFineSlashIconSolidSharp, PaintbrushFineSlashIconThin as PaintbrushFineSlashIconThinSharp } from "../static/sharp/p.js";
import { PaintbrushFineSlashIconLight as PaintbrushFineSlashIconLightSharpDuotone, PaintbrushFineSlashIconRegular as PaintbrushFineSlashIconRegularSharpDuotone, PaintbrushFineSlashIconSolid as PaintbrushFineSlashIconSolidSharpDuotone, PaintbrushFineSlashIconThin as PaintbrushFineSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaintbrushFineSlashIconLightClassic,
    "regular": PaintbrushFineSlashIconRegularClassic,
    "solid": PaintbrushFineSlashIconSolidClassic,
    "thin": PaintbrushFineSlashIconThinClassic,
  },
  "duotone": {
    "default": PaintbrushFineSlashIconDefaultDuotone,
    "light": PaintbrushFineSlashIconLightDuotone,
    "regular": PaintbrushFineSlashIconRegularDuotone,
    "thin": PaintbrushFineSlashIconThinDuotone,
  },
  "sharp": {
    "light": PaintbrushFineSlashIconLightSharp,
    "regular": PaintbrushFineSlashIconRegularSharp,
    "solid": PaintbrushFineSlashIconSolidSharp,
    "thin": PaintbrushFineSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaintbrushFineSlashIconLightSharpDuotone,
    "regular": PaintbrushFineSlashIconRegularSharpDuotone,
    "solid": PaintbrushFineSlashIconSolidSharpDuotone,
    "thin": PaintbrushFineSlashIconThinSharpDuotone,
  },
};

export const PaintbrushFineSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
