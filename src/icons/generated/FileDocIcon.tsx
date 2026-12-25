import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileDocIconLight as FileDocIconLightClassic, FileDocIconRegular as FileDocIconRegularClassic, FileDocIconSolid as FileDocIconSolidClassic, FileDocIconThin as FileDocIconThinClassic } from "../static/classic/f.js";
import { FileDocIconDefault as FileDocIconDefaultDuotone, FileDocIconLight as FileDocIconLightDuotone, FileDocIconRegular as FileDocIconRegularDuotone, FileDocIconThin as FileDocIconThinDuotone } from "../static/duotone/f.js";
import { FileDocIconLight as FileDocIconLightSharp, FileDocIconRegular as FileDocIconRegularSharp, FileDocIconSolid as FileDocIconSolidSharp, FileDocIconThin as FileDocIconThinSharp } from "../static/sharp/f.js";
import { FileDocIconLight as FileDocIconLightSharpDuotone, FileDocIconRegular as FileDocIconRegularSharpDuotone, FileDocIconSolid as FileDocIconSolidSharpDuotone, FileDocIconThin as FileDocIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileDocIconLightClassic,
    "regular": FileDocIconRegularClassic,
    "solid": FileDocIconSolidClassic,
    "thin": FileDocIconThinClassic,
  },
  "duotone": {
    "default": FileDocIconDefaultDuotone,
    "light": FileDocIconLightDuotone,
    "regular": FileDocIconRegularDuotone,
    "thin": FileDocIconThinDuotone,
  },
  "sharp": {
    "light": FileDocIconLightSharp,
    "regular": FileDocIconRegularSharp,
    "solid": FileDocIconSolidSharp,
    "thin": FileDocIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileDocIconLightSharpDuotone,
    "regular": FileDocIconRegularSharpDuotone,
    "solid": FileDocIconSolidSharpDuotone,
    "thin": FileDocIconThinSharpDuotone,
  },
};

export const FileDocIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
