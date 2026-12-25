import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileBanIconLight as FileBanIconLightClassic, FileBanIconRegular as FileBanIconRegularClassic, FileBanIconSolid as FileBanIconSolidClassic, FileBanIconThin as FileBanIconThinClassic } from "../static/classic/f.js";
import { FileBanIconDefault as FileBanIconDefaultDuotone, FileBanIconLight as FileBanIconLightDuotone, FileBanIconRegular as FileBanIconRegularDuotone, FileBanIconThin as FileBanIconThinDuotone } from "../static/duotone/f.js";
import { FileBanIconLight as FileBanIconLightSharp, FileBanIconRegular as FileBanIconRegularSharp, FileBanIconSolid as FileBanIconSolidSharp, FileBanIconThin as FileBanIconThinSharp } from "../static/sharp/f.js";
import { FileBanIconLight as FileBanIconLightSharpDuotone, FileBanIconRegular as FileBanIconRegularSharpDuotone, FileBanIconSolid as FileBanIconSolidSharpDuotone, FileBanIconThin as FileBanIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileBanIconLightClassic,
    "regular": FileBanIconRegularClassic,
    "solid": FileBanIconSolidClassic,
    "thin": FileBanIconThinClassic,
  },
  "duotone": {
    "default": FileBanIconDefaultDuotone,
    "light": FileBanIconLightDuotone,
    "regular": FileBanIconRegularDuotone,
    "thin": FileBanIconThinDuotone,
  },
  "sharp": {
    "light": FileBanIconLightSharp,
    "regular": FileBanIconRegularSharp,
    "solid": FileBanIconSolidSharp,
    "thin": FileBanIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileBanIconLightSharpDuotone,
    "regular": FileBanIconRegularSharpDuotone,
    "solid": FileBanIconSolidSharpDuotone,
    "thin": FileBanIconThinSharpDuotone,
  },
};

export const FileBanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
