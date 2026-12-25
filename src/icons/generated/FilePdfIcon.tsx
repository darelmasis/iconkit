import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilePdfIconLight as FilePdfIconLightClassic, FilePdfIconRegular as FilePdfIconRegularClassic, FilePdfIconSolid as FilePdfIconSolidClassic, FilePdfIconThin as FilePdfIconThinClassic } from "../static/classic/f.js";
import { FilePdfIconDefault as FilePdfIconDefaultDuotone, FilePdfIconLight as FilePdfIconLightDuotone, FilePdfIconRegular as FilePdfIconRegularDuotone, FilePdfIconThin as FilePdfIconThinDuotone } from "../static/duotone/f.js";
import { FilePdfIconLight as FilePdfIconLightSharp, FilePdfIconRegular as FilePdfIconRegularSharp, FilePdfIconSolid as FilePdfIconSolidSharp, FilePdfIconThin as FilePdfIconThinSharp } from "../static/sharp/f.js";
import { FilePdfIconLight as FilePdfIconLightSharpDuotone, FilePdfIconRegular as FilePdfIconRegularSharpDuotone, FilePdfIconSolid as FilePdfIconSolidSharpDuotone, FilePdfIconThin as FilePdfIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilePdfIconLightClassic,
    "regular": FilePdfIconRegularClassic,
    "solid": FilePdfIconSolidClassic,
    "thin": FilePdfIconThinClassic,
  },
  "duotone": {
    "default": FilePdfIconDefaultDuotone,
    "light": FilePdfIconLightDuotone,
    "regular": FilePdfIconRegularDuotone,
    "thin": FilePdfIconThinDuotone,
  },
  "sharp": {
    "light": FilePdfIconLightSharp,
    "regular": FilePdfIconRegularSharp,
    "solid": FilePdfIconSolidSharp,
    "thin": FilePdfIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilePdfIconLightSharpDuotone,
    "regular": FilePdfIconRegularSharpDuotone,
    "solid": FilePdfIconSolidSharpDuotone,
    "thin": FilePdfIconThinSharpDuotone,
  },
};

export const FilePdfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
