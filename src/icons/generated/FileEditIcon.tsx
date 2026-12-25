import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileEditIconLight as FileEditIconLightClassic, FileEditIconRegular as FileEditIconRegularClassic, FileEditIconSolid as FileEditIconSolidClassic, FileEditIconThin as FileEditIconThinClassic } from "../static/classic/f.js";
import { FileEditIconDefault as FileEditIconDefaultDuotone, FileEditIconLight as FileEditIconLightDuotone, FileEditIconRegular as FileEditIconRegularDuotone, FileEditIconThin as FileEditIconThinDuotone } from "../static/duotone/f.js";
import { FileEditIconLight as FileEditIconLightSharp, FileEditIconRegular as FileEditIconRegularSharp, FileEditIconSolid as FileEditIconSolidSharp, FileEditIconThin as FileEditIconThinSharp } from "../static/sharp/f.js";
import { FileEditIconLight as FileEditIconLightSharpDuotone, FileEditIconRegular as FileEditIconRegularSharpDuotone, FileEditIconSolid as FileEditIconSolidSharpDuotone, FileEditIconThin as FileEditIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileEditIconLightClassic,
    "regular": FileEditIconRegularClassic,
    "solid": FileEditIconSolidClassic,
    "thin": FileEditIconThinClassic,
  },
  "duotone": {
    "default": FileEditIconDefaultDuotone,
    "light": FileEditIconLightDuotone,
    "regular": FileEditIconRegularDuotone,
    "thin": FileEditIconThinDuotone,
  },
  "sharp": {
    "light": FileEditIconLightSharp,
    "regular": FileEditIconRegularSharp,
    "solid": FileEditIconSolidSharp,
    "thin": FileEditIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileEditIconLightSharpDuotone,
    "regular": FileEditIconRegularSharpDuotone,
    "solid": FileEditIconSolidSharpDuotone,
    "thin": FileEditIconThinSharpDuotone,
  },
};

export const FileEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
