import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PencilSlashIconLight as PencilSlashIconLightClassic, PencilSlashIconRegular as PencilSlashIconRegularClassic, PencilSlashIconSolid as PencilSlashIconSolidClassic, PencilSlashIconThin as PencilSlashIconThinClassic } from "../static/classic/p.js";
import { PencilSlashIconDefault as PencilSlashIconDefaultDuotone, PencilSlashIconLight as PencilSlashIconLightDuotone, PencilSlashIconRegular as PencilSlashIconRegularDuotone, PencilSlashIconThin as PencilSlashIconThinDuotone } from "../static/duotone/p.js";
import { PencilSlashIconLight as PencilSlashIconLightSharp, PencilSlashIconRegular as PencilSlashIconRegularSharp, PencilSlashIconSolid as PencilSlashIconSolidSharp, PencilSlashIconThin as PencilSlashIconThinSharp } from "../static/sharp/p.js";
import { PencilSlashIconLight as PencilSlashIconLightSharpDuotone, PencilSlashIconRegular as PencilSlashIconRegularSharpDuotone, PencilSlashIconSolid as PencilSlashIconSolidSharpDuotone, PencilSlashIconThin as PencilSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PencilSlashIconLightClassic,
    "regular": PencilSlashIconRegularClassic,
    "solid": PencilSlashIconSolidClassic,
    "thin": PencilSlashIconThinClassic,
  },
  "duotone": {
    "default": PencilSlashIconDefaultDuotone,
    "light": PencilSlashIconLightDuotone,
    "regular": PencilSlashIconRegularDuotone,
    "thin": PencilSlashIconThinDuotone,
  },
  "sharp": {
    "light": PencilSlashIconLightSharp,
    "regular": PencilSlashIconRegularSharp,
    "solid": PencilSlashIconSolidSharp,
    "thin": PencilSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PencilSlashIconLightSharpDuotone,
    "regular": PencilSlashIconRegularSharpDuotone,
    "solid": PencilSlashIconSolidSharpDuotone,
    "thin": PencilSlashIconThinSharpDuotone,
  },
};

export const PencilSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
