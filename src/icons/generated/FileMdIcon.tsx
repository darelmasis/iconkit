import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMdIconLight as FileMdIconLightClassic, FileMdIconRegular as FileMdIconRegularClassic, FileMdIconSolid as FileMdIconSolidClassic, FileMdIconThin as FileMdIconThinClassic } from "../static/classic/f.js";
import { FileMdIconDefault as FileMdIconDefaultDuotone, FileMdIconLight as FileMdIconLightDuotone, FileMdIconRegular as FileMdIconRegularDuotone, FileMdIconThin as FileMdIconThinDuotone } from "../static/duotone/f.js";
import { FileMdIconLight as FileMdIconLightSharp, FileMdIconRegular as FileMdIconRegularSharp, FileMdIconSolid as FileMdIconSolidSharp, FileMdIconThin as FileMdIconThinSharp } from "../static/sharp/f.js";
import { FileMdIconLight as FileMdIconLightSharpDuotone, FileMdIconRegular as FileMdIconRegularSharpDuotone, FileMdIconSolid as FileMdIconSolidSharpDuotone, FileMdIconThin as FileMdIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMdIconLightClassic,
    "regular": FileMdIconRegularClassic,
    "solid": FileMdIconSolidClassic,
    "thin": FileMdIconThinClassic,
  },
  "duotone": {
    "default": FileMdIconDefaultDuotone,
    "light": FileMdIconLightDuotone,
    "regular": FileMdIconRegularDuotone,
    "thin": FileMdIconThinDuotone,
  },
  "sharp": {
    "light": FileMdIconLightSharp,
    "regular": FileMdIconRegularSharp,
    "solid": FileMdIconSolidSharp,
    "thin": FileMdIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMdIconLightSharpDuotone,
    "regular": FileMdIconRegularSharpDuotone,
    "solid": FileMdIconSolidSharpDuotone,
    "thin": FileMdIconThinSharpDuotone,
  },
};

export const FileMdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
