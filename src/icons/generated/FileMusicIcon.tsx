import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMusicIconLight as FileMusicIconLightClassic, FileMusicIconRegular as FileMusicIconRegularClassic, FileMusicIconSolid as FileMusicIconSolidClassic, FileMusicIconThin as FileMusicIconThinClassic } from "../static/classic/f.js";
import { FileMusicIconDefault as FileMusicIconDefaultDuotone, FileMusicIconLight as FileMusicIconLightDuotone, FileMusicIconRegular as FileMusicIconRegularDuotone, FileMusicIconThin as FileMusicIconThinDuotone } from "../static/duotone/f.js";
import { FileMusicIconLight as FileMusicIconLightSharp, FileMusicIconRegular as FileMusicIconRegularSharp, FileMusicIconSolid as FileMusicIconSolidSharp, FileMusicIconThin as FileMusicIconThinSharp } from "../static/sharp/f.js";
import { FileMusicIconLight as FileMusicIconLightSharpDuotone, FileMusicIconRegular as FileMusicIconRegularSharpDuotone, FileMusicIconSolid as FileMusicIconSolidSharpDuotone, FileMusicIconThin as FileMusicIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMusicIconLightClassic,
    "regular": FileMusicIconRegularClassic,
    "solid": FileMusicIconSolidClassic,
    "thin": FileMusicIconThinClassic,
  },
  "duotone": {
    "default": FileMusicIconDefaultDuotone,
    "light": FileMusicIconLightDuotone,
    "regular": FileMusicIconRegularDuotone,
    "thin": FileMusicIconThinDuotone,
  },
  "sharp": {
    "light": FileMusicIconLightSharp,
    "regular": FileMusicIconRegularSharp,
    "solid": FileMusicIconSolidSharp,
    "thin": FileMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMusicIconLightSharpDuotone,
    "regular": FileMusicIconRegularSharpDuotone,
    "solid": FileMusicIconSolidSharpDuotone,
    "thin": FileMusicIconThinSharpDuotone,
  },
};

export const FileMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
