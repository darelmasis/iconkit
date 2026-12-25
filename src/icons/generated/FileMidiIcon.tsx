import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMidiIconLight as FileMidiIconLightClassic, FileMidiIconRegular as FileMidiIconRegularClassic, FileMidiIconSolid as FileMidiIconSolidClassic, FileMidiIconThin as FileMidiIconThinClassic } from "../static/classic/f.js";
import { FileMidiIconDefault as FileMidiIconDefaultDuotone, FileMidiIconLight as FileMidiIconLightDuotone, FileMidiIconRegular as FileMidiIconRegularDuotone, FileMidiIconThin as FileMidiIconThinDuotone } from "../static/duotone/f.js";
import { FileMidiIconLight as FileMidiIconLightSharp, FileMidiIconRegular as FileMidiIconRegularSharp, FileMidiIconSolid as FileMidiIconSolidSharp, FileMidiIconThin as FileMidiIconThinSharp } from "../static/sharp/f.js";
import { FileMidiIconLight as FileMidiIconLightSharpDuotone, FileMidiIconRegular as FileMidiIconRegularSharpDuotone, FileMidiIconSolid as FileMidiIconSolidSharpDuotone, FileMidiIconThin as FileMidiIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMidiIconLightClassic,
    "regular": FileMidiIconRegularClassic,
    "solid": FileMidiIconSolidClassic,
    "thin": FileMidiIconThinClassic,
  },
  "duotone": {
    "default": FileMidiIconDefaultDuotone,
    "light": FileMidiIconLightDuotone,
    "regular": FileMidiIconRegularDuotone,
    "thin": FileMidiIconThinDuotone,
  },
  "sharp": {
    "light": FileMidiIconLightSharp,
    "regular": FileMidiIconRegularSharp,
    "solid": FileMidiIconSolidSharp,
    "thin": FileMidiIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMidiIconLightSharpDuotone,
    "regular": FileMidiIconRegularSharpDuotone,
    "solid": FileMidiIconSolidSharpDuotone,
    "thin": FileMidiIconThinSharpDuotone,
  },
};

export const FileMidiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
