import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlbumIconLight as AlbumIconLightClassic, AlbumIconRegular as AlbumIconRegularClassic, AlbumIconSolid as AlbumIconSolidClassic, AlbumIconThin as AlbumIconThinClassic } from "../static/classic/a.js";
import { AlbumIconDefault as AlbumIconDefaultDuotone, AlbumIconLight as AlbumIconLightDuotone, AlbumIconRegular as AlbumIconRegularDuotone, AlbumIconThin as AlbumIconThinDuotone } from "../static/duotone/a.js";
import { AlbumIconLight as AlbumIconLightSharp, AlbumIconRegular as AlbumIconRegularSharp, AlbumIconSolid as AlbumIconSolidSharp, AlbumIconThin as AlbumIconThinSharp } from "../static/sharp/a.js";
import { AlbumIconLight as AlbumIconLightSharpDuotone, AlbumIconRegular as AlbumIconRegularSharpDuotone, AlbumIconSolid as AlbumIconSolidSharpDuotone, AlbumIconThin as AlbumIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlbumIconLightClassic,
    "regular": AlbumIconRegularClassic,
    "solid": AlbumIconSolidClassic,
    "thin": AlbumIconThinClassic,
  },
  "duotone": {
    "default": AlbumIconDefaultDuotone,
    "light": AlbumIconLightDuotone,
    "regular": AlbumIconRegularDuotone,
    "thin": AlbumIconThinDuotone,
  },
  "sharp": {
    "light": AlbumIconLightSharp,
    "regular": AlbumIconRegularSharp,
    "solid": AlbumIconSolidSharp,
    "thin": AlbumIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlbumIconLightSharpDuotone,
    "regular": AlbumIconRegularSharpDuotone,
    "solid": AlbumIconSolidSharpDuotone,
    "thin": AlbumIconThinSharpDuotone,
  },
};

export const AlbumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
