import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlbumCirclePlusIconLight as AlbumCirclePlusIconLightClassic, AlbumCirclePlusIconRegular as AlbumCirclePlusIconRegularClassic, AlbumCirclePlusIconSolid as AlbumCirclePlusIconSolidClassic, AlbumCirclePlusIconThin as AlbumCirclePlusIconThinClassic } from "../static/classic/a.js";
import { AlbumCirclePlusIconDefault as AlbumCirclePlusIconDefaultDuotone, AlbumCirclePlusIconLight as AlbumCirclePlusIconLightDuotone, AlbumCirclePlusIconRegular as AlbumCirclePlusIconRegularDuotone, AlbumCirclePlusIconThin as AlbumCirclePlusIconThinDuotone } from "../static/duotone/a.js";
import { AlbumCirclePlusIconLight as AlbumCirclePlusIconLightSharp, AlbumCirclePlusIconRegular as AlbumCirclePlusIconRegularSharp, AlbumCirclePlusIconSolid as AlbumCirclePlusIconSolidSharp, AlbumCirclePlusIconThin as AlbumCirclePlusIconThinSharp } from "../static/sharp/a.js";
import { AlbumCirclePlusIconLight as AlbumCirclePlusIconLightSharpDuotone, AlbumCirclePlusIconRegular as AlbumCirclePlusIconRegularSharpDuotone, AlbumCirclePlusIconSolid as AlbumCirclePlusIconSolidSharpDuotone, AlbumCirclePlusIconThin as AlbumCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlbumCirclePlusIconLightClassic,
    "regular": AlbumCirclePlusIconRegularClassic,
    "solid": AlbumCirclePlusIconSolidClassic,
    "thin": AlbumCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": AlbumCirclePlusIconDefaultDuotone,
    "light": AlbumCirclePlusIconLightDuotone,
    "regular": AlbumCirclePlusIconRegularDuotone,
    "thin": AlbumCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": AlbumCirclePlusIconLightSharp,
    "regular": AlbumCirclePlusIconRegularSharp,
    "solid": AlbumCirclePlusIconSolidSharp,
    "thin": AlbumCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlbumCirclePlusIconLightSharpDuotone,
    "regular": AlbumCirclePlusIconRegularSharpDuotone,
    "solid": AlbumCirclePlusIconSolidSharpDuotone,
    "thin": AlbumCirclePlusIconThinSharpDuotone,
  },
};

export const AlbumCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
