import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlbumCircleUserIconLight as AlbumCircleUserIconLightClassic, AlbumCircleUserIconRegular as AlbumCircleUserIconRegularClassic, AlbumCircleUserIconSolid as AlbumCircleUserIconSolidClassic, AlbumCircleUserIconThin as AlbumCircleUserIconThinClassic } from "../static/classic/a.js";
import { AlbumCircleUserIconDefault as AlbumCircleUserIconDefaultDuotone, AlbumCircleUserIconLight as AlbumCircleUserIconLightDuotone, AlbumCircleUserIconRegular as AlbumCircleUserIconRegularDuotone, AlbumCircleUserIconThin as AlbumCircleUserIconThinDuotone } from "../static/duotone/a.js";
import { AlbumCircleUserIconLight as AlbumCircleUserIconLightSharp, AlbumCircleUserIconRegular as AlbumCircleUserIconRegularSharp, AlbumCircleUserIconSolid as AlbumCircleUserIconSolidSharp, AlbumCircleUserIconThin as AlbumCircleUserIconThinSharp } from "../static/sharp/a.js";
import { AlbumCircleUserIconLight as AlbumCircleUserIconLightSharpDuotone, AlbumCircleUserIconRegular as AlbumCircleUserIconRegularSharpDuotone, AlbumCircleUserIconSolid as AlbumCircleUserIconSolidSharpDuotone, AlbumCircleUserIconThin as AlbumCircleUserIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlbumCircleUserIconLightClassic,
    "regular": AlbumCircleUserIconRegularClassic,
    "solid": AlbumCircleUserIconSolidClassic,
    "thin": AlbumCircleUserIconThinClassic,
  },
  "duotone": {
    "default": AlbumCircleUserIconDefaultDuotone,
    "light": AlbumCircleUserIconLightDuotone,
    "regular": AlbumCircleUserIconRegularDuotone,
    "thin": AlbumCircleUserIconThinDuotone,
  },
  "sharp": {
    "light": AlbumCircleUserIconLightSharp,
    "regular": AlbumCircleUserIconRegularSharp,
    "solid": AlbumCircleUserIconSolidSharp,
    "thin": AlbumCircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlbumCircleUserIconLightSharpDuotone,
    "regular": AlbumCircleUserIconRegularSharpDuotone,
    "solid": AlbumCircleUserIconSolidSharpDuotone,
    "thin": AlbumCircleUserIconThinSharpDuotone,
  },
};

export const AlbumCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
