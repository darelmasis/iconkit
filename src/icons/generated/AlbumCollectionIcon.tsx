import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlbumCollectionIconLight as AlbumCollectionIconLightClassic, AlbumCollectionIconRegular as AlbumCollectionIconRegularClassic, AlbumCollectionIconSolid as AlbumCollectionIconSolidClassic, AlbumCollectionIconThin as AlbumCollectionIconThinClassic } from "../static/classic/a.js";
import { AlbumCollectionIconDefault as AlbumCollectionIconDefaultDuotone, AlbumCollectionIconLight as AlbumCollectionIconLightDuotone, AlbumCollectionIconRegular as AlbumCollectionIconRegularDuotone, AlbumCollectionIconThin as AlbumCollectionIconThinDuotone } from "../static/duotone/a.js";
import { AlbumCollectionIconLight as AlbumCollectionIconLightSharp, AlbumCollectionIconRegular as AlbumCollectionIconRegularSharp, AlbumCollectionIconSolid as AlbumCollectionIconSolidSharp, AlbumCollectionIconThin as AlbumCollectionIconThinSharp } from "../static/sharp/a.js";
import { AlbumCollectionIconLight as AlbumCollectionIconLightSharpDuotone, AlbumCollectionIconRegular as AlbumCollectionIconRegularSharpDuotone, AlbumCollectionIconSolid as AlbumCollectionIconSolidSharpDuotone, AlbumCollectionIconThin as AlbumCollectionIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlbumCollectionIconLightClassic,
    "regular": AlbumCollectionIconRegularClassic,
    "solid": AlbumCollectionIconSolidClassic,
    "thin": AlbumCollectionIconThinClassic,
  },
  "duotone": {
    "default": AlbumCollectionIconDefaultDuotone,
    "light": AlbumCollectionIconLightDuotone,
    "regular": AlbumCollectionIconRegularDuotone,
    "thin": AlbumCollectionIconThinDuotone,
  },
  "sharp": {
    "light": AlbumCollectionIconLightSharp,
    "regular": AlbumCollectionIconRegularSharp,
    "solid": AlbumCollectionIconSolidSharp,
    "thin": AlbumCollectionIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlbumCollectionIconLightSharpDuotone,
    "regular": AlbumCollectionIconRegularSharpDuotone,
    "solid": AlbumCollectionIconSolidSharpDuotone,
    "thin": AlbumCollectionIconThinSharpDuotone,
  },
};

export const AlbumCollectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
