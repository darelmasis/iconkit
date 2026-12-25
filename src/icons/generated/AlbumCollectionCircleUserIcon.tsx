import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlbumCollectionCircleUserIconLight as AlbumCollectionCircleUserIconLightClassic, AlbumCollectionCircleUserIconRegular as AlbumCollectionCircleUserIconRegularClassic, AlbumCollectionCircleUserIconSolid as AlbumCollectionCircleUserIconSolidClassic, AlbumCollectionCircleUserIconThin as AlbumCollectionCircleUserIconThinClassic } from "../static/classic/a.js";
import { AlbumCollectionCircleUserIconDefault as AlbumCollectionCircleUserIconDefaultDuotone, AlbumCollectionCircleUserIconLight as AlbumCollectionCircleUserIconLightDuotone, AlbumCollectionCircleUserIconRegular as AlbumCollectionCircleUserIconRegularDuotone, AlbumCollectionCircleUserIconThin as AlbumCollectionCircleUserIconThinDuotone } from "../static/duotone/a.js";
import { AlbumCollectionCircleUserIconLight as AlbumCollectionCircleUserIconLightSharp, AlbumCollectionCircleUserIconRegular as AlbumCollectionCircleUserIconRegularSharp, AlbumCollectionCircleUserIconSolid as AlbumCollectionCircleUserIconSolidSharp, AlbumCollectionCircleUserIconThin as AlbumCollectionCircleUserIconThinSharp } from "../static/sharp/a.js";
import { AlbumCollectionCircleUserIconLight as AlbumCollectionCircleUserIconLightSharpDuotone, AlbumCollectionCircleUserIconRegular as AlbumCollectionCircleUserIconRegularSharpDuotone, AlbumCollectionCircleUserIconSolid as AlbumCollectionCircleUserIconSolidSharpDuotone, AlbumCollectionCircleUserIconThin as AlbumCollectionCircleUserIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlbumCollectionCircleUserIconLightClassic,
    "regular": AlbumCollectionCircleUserIconRegularClassic,
    "solid": AlbumCollectionCircleUserIconSolidClassic,
    "thin": AlbumCollectionCircleUserIconThinClassic,
  },
  "duotone": {
    "default": AlbumCollectionCircleUserIconDefaultDuotone,
    "light": AlbumCollectionCircleUserIconLightDuotone,
    "regular": AlbumCollectionCircleUserIconRegularDuotone,
    "thin": AlbumCollectionCircleUserIconThinDuotone,
  },
  "sharp": {
    "light": AlbumCollectionCircleUserIconLightSharp,
    "regular": AlbumCollectionCircleUserIconRegularSharp,
    "solid": AlbumCollectionCircleUserIconSolidSharp,
    "thin": AlbumCollectionCircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlbumCollectionCircleUserIconLightSharpDuotone,
    "regular": AlbumCollectionCircleUserIconRegularSharpDuotone,
    "solid": AlbumCollectionCircleUserIconSolidSharpDuotone,
    "thin": AlbumCollectionCircleUserIconThinSharpDuotone,
  },
};

export const AlbumCollectionCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
