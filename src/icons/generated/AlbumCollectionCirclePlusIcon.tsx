import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlbumCollectionCirclePlusIconLight as AlbumCollectionCirclePlusIconLightClassic, AlbumCollectionCirclePlusIconRegular as AlbumCollectionCirclePlusIconRegularClassic, AlbumCollectionCirclePlusIconSolid as AlbumCollectionCirclePlusIconSolidClassic, AlbumCollectionCirclePlusIconThin as AlbumCollectionCirclePlusIconThinClassic } from "../static/classic/a.js";
import { AlbumCollectionCirclePlusIconDefault as AlbumCollectionCirclePlusIconDefaultDuotone, AlbumCollectionCirclePlusIconLight as AlbumCollectionCirclePlusIconLightDuotone, AlbumCollectionCirclePlusIconRegular as AlbumCollectionCirclePlusIconRegularDuotone, AlbumCollectionCirclePlusIconThin as AlbumCollectionCirclePlusIconThinDuotone } from "../static/duotone/a.js";
import { AlbumCollectionCirclePlusIconLight as AlbumCollectionCirclePlusIconLightSharp, AlbumCollectionCirclePlusIconRegular as AlbumCollectionCirclePlusIconRegularSharp, AlbumCollectionCirclePlusIconSolid as AlbumCollectionCirclePlusIconSolidSharp, AlbumCollectionCirclePlusIconThin as AlbumCollectionCirclePlusIconThinSharp } from "../static/sharp/a.js";
import { AlbumCollectionCirclePlusIconLight as AlbumCollectionCirclePlusIconLightSharpDuotone, AlbumCollectionCirclePlusIconRegular as AlbumCollectionCirclePlusIconRegularSharpDuotone, AlbumCollectionCirclePlusIconSolid as AlbumCollectionCirclePlusIconSolidSharpDuotone, AlbumCollectionCirclePlusIconThin as AlbumCollectionCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlbumCollectionCirclePlusIconLightClassic,
    "regular": AlbumCollectionCirclePlusIconRegularClassic,
    "solid": AlbumCollectionCirclePlusIconSolidClassic,
    "thin": AlbumCollectionCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": AlbumCollectionCirclePlusIconDefaultDuotone,
    "light": AlbumCollectionCirclePlusIconLightDuotone,
    "regular": AlbumCollectionCirclePlusIconRegularDuotone,
    "thin": AlbumCollectionCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": AlbumCollectionCirclePlusIconLightSharp,
    "regular": AlbumCollectionCirclePlusIconRegularSharp,
    "solid": AlbumCollectionCirclePlusIconSolidSharp,
    "thin": AlbumCollectionCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlbumCollectionCirclePlusIconLightSharpDuotone,
    "regular": AlbumCollectionCirclePlusIconRegularSharpDuotone,
    "solid": AlbumCollectionCirclePlusIconSolidSharpDuotone,
    "thin": AlbumCollectionCirclePlusIconThinSharpDuotone,
  },
};

export const AlbumCollectionCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
