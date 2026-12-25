import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenNibSlashIconLight as PenNibSlashIconLightClassic, PenNibSlashIconRegular as PenNibSlashIconRegularClassic, PenNibSlashIconSolid as PenNibSlashIconSolidClassic, PenNibSlashIconThin as PenNibSlashIconThinClassic } from "../static/classic/p.js";
import { PenNibSlashIconDefault as PenNibSlashIconDefaultDuotone, PenNibSlashIconLight as PenNibSlashIconLightDuotone, PenNibSlashIconRegular as PenNibSlashIconRegularDuotone, PenNibSlashIconThin as PenNibSlashIconThinDuotone } from "../static/duotone/p.js";
import { PenNibSlashIconLight as PenNibSlashIconLightSharp, PenNibSlashIconRegular as PenNibSlashIconRegularSharp, PenNibSlashIconSolid as PenNibSlashIconSolidSharp, PenNibSlashIconThin as PenNibSlashIconThinSharp } from "../static/sharp/p.js";
import { PenNibSlashIconLight as PenNibSlashIconLightSharpDuotone, PenNibSlashIconRegular as PenNibSlashIconRegularSharpDuotone, PenNibSlashIconSolid as PenNibSlashIconSolidSharpDuotone, PenNibSlashIconThin as PenNibSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenNibSlashIconLightClassic,
    "regular": PenNibSlashIconRegularClassic,
    "solid": PenNibSlashIconSolidClassic,
    "thin": PenNibSlashIconThinClassic,
  },
  "duotone": {
    "default": PenNibSlashIconDefaultDuotone,
    "light": PenNibSlashIconLightDuotone,
    "regular": PenNibSlashIconRegularDuotone,
    "thin": PenNibSlashIconThinDuotone,
  },
  "sharp": {
    "light": PenNibSlashIconLightSharp,
    "regular": PenNibSlashIconRegularSharp,
    "solid": PenNibSlashIconSolidSharp,
    "thin": PenNibSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenNibSlashIconLightSharpDuotone,
    "regular": PenNibSlashIconRegularSharpDuotone,
    "solid": PenNibSlashIconSolidSharpDuotone,
    "thin": PenNibSlashIconThinSharpDuotone,
  },
};

export const PenNibSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
