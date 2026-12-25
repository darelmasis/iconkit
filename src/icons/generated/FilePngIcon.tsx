import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilePngIconLight as FilePngIconLightClassic, FilePngIconRegular as FilePngIconRegularClassic, FilePngIconSolid as FilePngIconSolidClassic, FilePngIconThin as FilePngIconThinClassic } from "../static/classic/f.js";
import { FilePngIconDefault as FilePngIconDefaultDuotone, FilePngIconLight as FilePngIconLightDuotone, FilePngIconRegular as FilePngIconRegularDuotone, FilePngIconThin as FilePngIconThinDuotone } from "../static/duotone/f.js";
import { FilePngIconLight as FilePngIconLightSharp, FilePngIconRegular as FilePngIconRegularSharp, FilePngIconSolid as FilePngIconSolidSharp, FilePngIconThin as FilePngIconThinSharp } from "../static/sharp/f.js";
import { FilePngIconLight as FilePngIconLightSharpDuotone, FilePngIconRegular as FilePngIconRegularSharpDuotone, FilePngIconSolid as FilePngIconSolidSharpDuotone, FilePngIconThin as FilePngIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilePngIconLightClassic,
    "regular": FilePngIconRegularClassic,
    "solid": FilePngIconSolidClassic,
    "thin": FilePngIconThinClassic,
  },
  "duotone": {
    "default": FilePngIconDefaultDuotone,
    "light": FilePngIconLightDuotone,
    "regular": FilePngIconRegularDuotone,
    "thin": FilePngIconThinDuotone,
  },
  "sharp": {
    "light": FilePngIconLightSharp,
    "regular": FilePngIconRegularSharp,
    "solid": FilePngIconSolidSharp,
    "thin": FilePngIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilePngIconLightSharpDuotone,
    "regular": FilePngIconRegularSharpDuotone,
    "solid": FilePngIconSolidSharpDuotone,
    "thin": FilePngIconThinSharpDuotone,
  },
};

export const FilePngIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
