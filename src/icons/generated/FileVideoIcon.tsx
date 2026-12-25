import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileVideoIconLight as FileVideoIconLightClassic, FileVideoIconRegular as FileVideoIconRegularClassic, FileVideoIconSolid as FileVideoIconSolidClassic, FileVideoIconThin as FileVideoIconThinClassic } from "../static/classic/f.js";
import { FileVideoIconDefault as FileVideoIconDefaultDuotone, FileVideoIconLight as FileVideoIconLightDuotone, FileVideoIconRegular as FileVideoIconRegularDuotone, FileVideoIconThin as FileVideoIconThinDuotone } from "../static/duotone/f.js";
import { FileVideoIconLight as FileVideoIconLightSharp, FileVideoIconRegular as FileVideoIconRegularSharp, FileVideoIconSolid as FileVideoIconSolidSharp, FileVideoIconThin as FileVideoIconThinSharp } from "../static/sharp/f.js";
import { FileVideoIconLight as FileVideoIconLightSharpDuotone, FileVideoIconRegular as FileVideoIconRegularSharpDuotone, FileVideoIconSolid as FileVideoIconSolidSharpDuotone, FileVideoIconThin as FileVideoIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileVideoIconLightClassic,
    "regular": FileVideoIconRegularClassic,
    "solid": FileVideoIconSolidClassic,
    "thin": FileVideoIconThinClassic,
  },
  "duotone": {
    "default": FileVideoIconDefaultDuotone,
    "light": FileVideoIconLightDuotone,
    "regular": FileVideoIconRegularDuotone,
    "thin": FileVideoIconThinDuotone,
  },
  "sharp": {
    "light": FileVideoIconLightSharp,
    "regular": FileVideoIconRegularSharp,
    "solid": FileVideoIconSolidSharp,
    "thin": FileVideoIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileVideoIconLightSharpDuotone,
    "regular": FileVideoIconRegularSharpDuotone,
    "solid": FileVideoIconSolidSharpDuotone,
    "thin": FileVideoIconThinSharpDuotone,
  },
};

export const FileVideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
