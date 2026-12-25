import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashAltSlashIconLight as TrashAltSlashIconLightClassic, TrashAltSlashIconRegular as TrashAltSlashIconRegularClassic, TrashAltSlashIconSolid as TrashAltSlashIconSolidClassic, TrashAltSlashIconThin as TrashAltSlashIconThinClassic } from "../static/classic/t.js";
import { TrashAltSlashIconDefault as TrashAltSlashIconDefaultDuotone, TrashAltSlashIconLight as TrashAltSlashIconLightDuotone, TrashAltSlashIconRegular as TrashAltSlashIconRegularDuotone, TrashAltSlashIconThin as TrashAltSlashIconThinDuotone } from "../static/duotone/t.js";
import { TrashAltSlashIconLight as TrashAltSlashIconLightSharp, TrashAltSlashIconRegular as TrashAltSlashIconRegularSharp, TrashAltSlashIconSolid as TrashAltSlashIconSolidSharp, TrashAltSlashIconThin as TrashAltSlashIconThinSharp } from "../static/sharp/t.js";
import { TrashAltSlashIconLight as TrashAltSlashIconLightSharpDuotone, TrashAltSlashIconRegular as TrashAltSlashIconRegularSharpDuotone, TrashAltSlashIconSolid as TrashAltSlashIconSolidSharpDuotone, TrashAltSlashIconThin as TrashAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashAltSlashIconLightClassic,
    "regular": TrashAltSlashIconRegularClassic,
    "solid": TrashAltSlashIconSolidClassic,
    "thin": TrashAltSlashIconThinClassic,
  },
  "duotone": {
    "default": TrashAltSlashIconDefaultDuotone,
    "light": TrashAltSlashIconLightDuotone,
    "regular": TrashAltSlashIconRegularDuotone,
    "thin": TrashAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": TrashAltSlashIconLightSharp,
    "regular": TrashAltSlashIconRegularSharp,
    "solid": TrashAltSlashIconSolidSharp,
    "thin": TrashAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashAltSlashIconLightSharpDuotone,
    "regular": TrashAltSlashIconRegularSharpDuotone,
    "solid": TrashAltSlashIconSolidSharpDuotone,
    "thin": TrashAltSlashIconThinSharpDuotone,
  },
};

export const TrashAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
